using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Text.RegularExpressions;
using UglyToad.PdfPig;
using UglyToad.PdfPig.Content;
using UglyToad.PdfPig.DocumentLayoutAnalysis.TextExtractor;

namespace MoonAot.Med;

/// <summary>
/// PDF 医学书 → MedBookDraft：
/// 每页一个章节（「第 N 页」），页内可读文本合并 PDF 断行后按句/段切成 chunk，与 EPUB / Markdown 共用同一
/// chapters / chunks / med_fts 模型 —— 精读、概念命中（med_hits）、简拼与 FTS5 检索、图谱双链全部自动可用。
/// 扫描版 PDF（无文本层）与文本层乱码（缺 ToUnicode 映射）会被识别并抛出说明，由导入器跳过，不污染索引。
/// </summary>
public static class MedPdf
{
    public const int ChunkTarget = 520;
    private static readonly Regex PageNumberNoise = new(
        @"^\s*(?:第?\s*\d{1,4}\s*页?|\d{1,4}\s*/\s*\d{1,4}|[-—–·•\s]{1,8})\s*$",
        RegexOptions.Compiled);

    public static MedBookDraft Parse(string path, string volume, Action<int, int, string>? progress = null)
    {
        var draft = new MedBookDraft
        {
            Title = CleanTitle(Path.GetFileNameWithoutExtension(path)),
            Volume = volume,
            DocCount = 1,
        };
        using var doc = PdfDocument.Open(path);
        try
        {
            var ti = doc.Information?.Title;
            if (!string.IsNullOrWhiteSpace(ti) && ti.Trim().Length >= 2 && MedPdfQuality.ReadableRatio(ti) >= 0.5)
                draft.Title = ti.Trim();
        }
        catch { }

        int pages = doc.NumberOfPages;
        if (pages <= 0) throw new InvalidOperationException("PDF 没有可读页面");

        int ord = 0, p = 0, usablePages = 0, emptyPages = 0;
        long cjkTotal = 0, charsTotal = 0, charPos = 0;
        for (int i = 1; i <= pages; i++)
        {
            progress?.Invoke(i, pages, $"抽取第 {i}/{pages} 页");
            string raw;
            try
            {
                var page = doc.GetPage(i);
                raw = SafePageText(page);
            }
            catch (Exception ex)
            {
                draft.Messages.Add($"第 {i} 页解析失败：{ex.Message}");
                emptyPages++;
                continue;
            }
            var text = NormalizePage(raw);
            var cjk = MedPdfQuality.CountCjk(text);
            if (text.Length < 40 || MedPdfQuality.ReadableRatio(text) < 0.55)
            {
                // 图片/扫描页或乱码页：跳过，不生成章节
                emptyPages++;
                continue;
            }
            usablePages++;
            cjkTotal += cjk;
            charsTotal += text.Length;

            var title = $"第 {i} 页";
            var ch = new MedChapterDraft
            {
                Id = MedEpub.NewId("c"),
                Title = title,
                TitleNorm = MedText.NormalizeTitle(title),
                Level = 1,
                Ord = ord++,
                SpineIndex = i - 1,
                Href = $"page:{i}",
                PageHint = $"p.{i}",
                DocIndex = 0,
                BlockStart = 0,
                BlockEnd = 0,
                CharStart = (int)Math.Min(int.MaxValue, charPos),
                CharEnd = (int)Math.Min(int.MaxValue, charPos + text.Length),
            };
            draft.Chapters.Add(ch);
            foreach (var (t, cs, ce) in MedPdfQuality.SplitChunks(text, ChunkTarget))
            {
                draft.Chunks.Add(new MedChunkRow
                {
                    Id = MedEpub.NewId("k"),
                    ChapterId = ch.Id,
                    Ord = draft.Chunks.Count,
                    Text = t,
                    Norm = MedText.NormalizeText(t),
                    PStart = p,
                    PEnd = p,
                    CharStart = cs,
                    CharEnd = ce,
                });
                p++;
            }
            charPos += text.Length + 1;
        }

        if (usablePages == 0 || (double)usablePages / pages < 0.30)
            throw new InvalidOperationException($"疑似扫描版或文本层不可用（{pages} 页中仅 {usablePages} 页可读），已跳过");
        if (charsTotal > 0 && cjkTotal / Math.Max(1, usablePages) < 8 && (double)cjkTotal / charsTotal < 0.08)
            throw new InvalidOperationException($"文本层疑似乱码（缺少中文映射，可读页 {usablePages}/{pages}），已跳过");

        draft.AnchorTotal = draft.AnchorResolved = draft.Chapters.Count;
        draft.CharCount = charsTotal;
        if (emptyPages > 0) draft.Messages.Add($"跳过无文本页 {emptyPages} 页（图片/扫描页）");
        return draft;
    }

    private static string SafePageText(Page page)
    {
        try
        {
            var t = ContentOrderTextExtractor.GetText(page, true);
            if (!string.IsNullOrEmpty(t)) return t;
        }
        catch { }
        try { return page.Text ?? ""; } catch { return ""; }
    }

    /// <summary>逐行清理（去页码噪声）、合并 PDF 断行：中文直接拼、拉丁词间补空格、行尾连字符去掉。</summary>
    private static string NormalizePage(string raw)
    {
        if (string.IsNullOrEmpty(raw)) return "";
        var lines = new List<string>();
        foreach (var l0 in raw.Replace("\r\n", "\n").Replace('\r', '\n').Replace('\u00A0', ' ').Split('\n'))
        {
            var l = l0.Trim();
            if (l.Length == 0 || PageNumberNoise.IsMatch(l)) continue;
            lines.Add(l);
        }
        if (lines.Count == 0) return "";
        var sb = new StringBuilder();
        foreach (var l in lines)
        {
            if (sb.Length == 0) { sb.Append(l); continue; }
            var prev = sb[^1];
            var next = l[0];
            var latinPrev = prev < 128 && char.IsLetterOrDigit(prev);
            var latinNext = next < 128 && char.IsLetterOrDigit(next);
            if (prev == '-' && latinNext) { sb.Length--; sb.Append(l); }
            else if (latinPrev && latinNext) sb.Append(' ').Append(l);
            else sb.Append(l);
        }
        return Regex.Replace(sb.ToString(), "[ \\t]{2,}", " ");
    }

    private static string CleanTitle(string name)
    {
        var t = (name ?? "").Trim().TrimEnd('_', '-', ' ');
        t = Regex.Replace(t, @"[\s_-]*(?:PDF)?\s*\d{2,4}\s*页[\s_]*$", "", RegexOptions.IgnoreCase);
        t = Regex.Replace(t, @"\s+", " ");
        return t.Length > 0 ? t : (name ?? "");
    }
}

/// <summary>PDF 文本质量判定（扫描版/乱码检测）与按句切块工具。</summary>
internal static class MedPdfQuality
{
    private const string PunctAscii = ".,;:!?()[]{}<>+-=/%'\"#&@*_~\\|`$^";
    private const string PunctCjk = "，。、；：！？（）【】《》“”‘’…—·「」『』％＝＋－×÷≤≥±°";

    public static int CountCjk(string s)
    {
        int n = 0;
        foreach (var ch in s) if (ch >= 0x4E00 && ch <= 0x9FFF) n++;
        return n;
    }

    /// <summary>可读字符占比：汉字 + ASCII 字母数字 + 常用中英文标点（空白不计）。</summary>
    public static double ReadableRatio(string s)
    {
        if (string.IsNullOrEmpty(s)) return 0;
        int ok = 0, total = 0;
        foreach (var ch in s)
        {
            if (char.IsWhiteSpace(ch)) continue;
            total++;
            if (ch >= 0x4E00 && ch <= 0x9FFF) ok++;
            else if (ch < 128 && (char.IsLetterOrDigit(ch) || PunctAscii.IndexOf(ch) >= 0)) ok++;
            else if (PunctCjk.IndexOf(ch) >= 0) ok++;
        }
        return total == 0 ? 0 : (double)ok / total;
    }

    /// <summary>按句末标点 / 逗号切块（先按目标长度取窗口，再回退到最近切点）。</summary>
    public static List<(string Text, int CharStart, int CharEnd)> SplitChunks(string text, int target)
    {
        var res = new List<(string, int, int)>();
        int pos = 0, n = text.Length;
        int minCut = target * 2 / 3;
        while (pos < n)
        {
            int remain = n - pos;
            int len = remain <= target + target / 2 ? remain : target;
            if (len < remain)
            {
                int cut = -1;
                for (int i = pos + len; i > pos + minCut; i--)
                {
                    var ch = text[i - 1];
                    if (ch is '。' or '！' or '？' or '；' or '\n') { cut = i; break; }
                }
                if (cut < 0)
                    for (int i = pos + len; i > pos + minCut; i--)
                    {
                        var ch = text[i - 1];
                        if (ch is '，' or ',' or '、' or ' ' or '：') { cut = i; break; }
                    }
                if (cut < 0) cut = pos + len;
                len = cut - pos;
            }
            var t = text.Substring(pos, len).Trim();
            if (t.Length > 0) res.Add((t, pos, pos + len));
            pos += len;
        }
        return res;
    }
}
