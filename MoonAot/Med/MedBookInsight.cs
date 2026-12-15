using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using Microsoft.Data.Sqlite;
using static MoonAot.Med.MedDatabase;

namespace MoonAot.Med;

/// <summary>书内一个关键词（命中该书的概念或书中术语）。</summary>
public class MedBookKeywordDto
{
    public string Id { get; set; } = "";
    public string Name { get; set; } = "";
    public string Type { get; set; } = "";
    public string Category { get; set; } = "";
    /// <summary>在书中出现的总次数（med_hits.tf 之和）。</summary>
    public long Tf { get; set; }
    /// <summary>命中的段落数。</summary>
    public long Chunks { get; set; }
}

public class MedBookKeywordsDto
{
    public bool Ok { get; set; }
    public string BookId { get; set; } = "";
    public string Title { get; set; } = "";
    /// <summary>书中命中的不同概念总数（不受 limit / 过滤影响）。</summary>
    public int Total { get; set; }
    public List<MedBookKeywordDto> Items { get; set; } = new();
}

/// <summary>
/// 按「书」看医学助手：
/// 1) 书内全部关键词（med_hits 按 concept 聚合，按出现次数降序）；
/// 2) 书内图谱（节点 = 书内命中概念，边 = 同一段落内共同出现的关系，权重 = 共现段落数）。
/// </summary>
public static class MedBookInsight
{
    public static MedBookKeywordsDto Keywords(string bookId, string? q = null, int limit = 600)
    {
        var dto = new MedBookKeywordsDto { BookId = bookId ?? "" };
        if (string.IsNullOrWhiteSpace(bookId)) return dto;
        limit = Math.Clamp(limit, 1, 3000);
        using var cn = MedDatabase.Instance.Open();
        using (var t = Cmd(cn, "SELECT title FROM med_books WHERE id=$b;"))
        {
            P(t, "$b", bookId);
            dto.Title = t.ExecuteScalar() as string ?? "";
        }
        using (var c = Cmd(cn, "SELECT COUNT(DISTINCT concept_id) FROM med_hits WHERE book_id=$b;"))
        {
            P(c, "$b", bookId);
            dto.Total = Convert.ToInt32(c.ExecuteScalar() ?? 0L);
        }
        var filter = "";
        var needle = (q ?? "").Trim();
        if (needle.Length > 0)
        {
            filter = " AND (c.name LIKE $q ESCAPE '\\' OR c.name_norm LIKE $q ESCAPE '\\')";
            needle = "%" + needle.Replace("\\", "\\\\").Replace("%", "\\%").Replace("_", "\\_") + "%";
        }
        using var cmd = Cmd(cn,
            "SELECT h.concept_id, c.name, c.type, COALESCE(c.category,''), SUM(h.tf) AS t, COUNT(*) AS n " +
            "FROM med_hits h JOIN med_concepts c ON c.id = h.concept_id WHERE h.book_id=$b" + filter +
            " GROUP BY h.concept_id ORDER BY (c.type = 'term') ASC, t DESC, n DESC, c.name LIMIT $n;");
        P(cmd, "$b", bookId);
        P(cmd, "$n", limit);
        if (needle.Length > 0) P(cmd, "$q", needle);
        using var r = cmd.ExecuteReader();
        while (r.Read())
            dto.Items.Add(new MedBookKeywordDto
            {
                Id = r.GetString(0),
                Name = r.GetString(1),
                Type = r.GetString(2),
                Category = r.IsDBNull(3) ? "" : r.GetString(3),
                Tf = r.GetInt64(4),
                Chunks = r.GetInt64(5),
            });
        dto.Ok = true;
        return dto;
    }

    public static MedGraphDto BookGraph(string bookId, int limit = 80)
    {
        var dto = new MedGraphDto();
        if (string.IsNullOrWhiteSpace(bookId)) return dto;
        limit = Math.Clamp(limit, 10, 150);
        using var cn = MedDatabase.Instance.Open();

        // 1) 节点：书内命中概念 top limit（权重 = 命中次数，限幅便于渲染半径）
        var nodes = new List<(string Id, string Name, string Type, long Tf, long Chunks)>();
        using (var cmd = Cmd(cn,
            "SELECT h.concept_id, c.name, c.type, SUM(h.tf) AS t, COUNT(*) AS n " +
            "FROM med_hits h JOIN med_concepts c ON c.id = h.concept_id WHERE h.book_id=$b " +
            "GROUP BY h.concept_id ORDER BY (c.type = 'term') ASC, t DESC, n DESC, c.name LIMIT $n;"))
        {
            P(cmd, "$b", bookId);
            P(cmd, "$n", limit);
            using var r = cmd.ExecuteReader();
            while (r.Read()) nodes.Add((r.GetString(0), r.GetString(1), r.GetString(2), r.GetInt64(3), r.GetInt64(4)));
        }
        if (nodes.Count == 0) return dto;
        foreach (var n in nodes)
            dto.Nodes.Add(new MedGraphNode
            {
                Id = "concept:" + n.Id,
                Type = n.Type,
                Label = n.Name,
                Weight = (int)Math.Clamp(n.Tf, 1, 200),
            });

        // 2) 边：同一段落（chunk）内共同出现 = 书内关系；只连 top 节点
        var sb = new StringBuilder();
        sb.Append("SELECT a.concept_id, b.concept_id, COUNT(*) AS w " +
                  "FROM med_hits a JOIN med_hits b ON a.chunk_id = b.chunk_id AND a.concept_id < b.concept_id " +
                  "WHERE a.book_id = $b AND a.concept_id IN (");
        for (int i = 0; i < nodes.Count; i++) sb.Append(i == 0 ? "$c" + i : ",$c" + i);
        sb.Append(") AND b.concept_id IN (");
        for (int i = 0; i < nodes.Count; i++) sb.Append(i == 0 ? "$c" + i : ",$c" + i);
        sb.Append(") GROUP BY a.concept_id, b.concept_id ORDER BY w DESC LIMIT $e;");
        using (var cmd = Cmd(cn, sb.ToString()))
        {
            P(cmd, "$b", bookId);
            P(cmd, "$e", limit * 3);
            for (int i = 0; i < nodes.Count; i++) P(cmd, "$c" + i, nodes[i].Id);
            using var r = cmd.ExecuteReader();
            while (r.Read())
                dto.Edges.Add(new MedGraphEdge
                {
                    Source = "concept:" + r.GetString(0),
                    Target = "concept:" + r.GetString(1),
                    Kind = "cooccur",
                    Weight = r.GetInt32(2),
                });
        }

        // 3) 书内概念总数 > limit → 标记被截断
        using (var c = Cmd(cn, "SELECT COUNT(DISTINCT concept_id) FROM med_hits WHERE book_id=$b;"))
        {
            P(c, "$b", bookId);
            dto.Truncated = Convert.ToInt32(c.ExecuteScalar() ?? 0L) > nodes.Count ? 1 : 0;
        }
        return dto;
    }
}
