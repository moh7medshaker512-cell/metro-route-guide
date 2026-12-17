import unittest
from network import LINES, NETWORK
from search import bfs, ucs

class SearchTests(unittest.TestCase):
    def test_graph_contains_all_line_stations(self):
        expected = {station for line in LINES for station in line.split(",")}
        self.assertEqual(len(NETWORK), 83)
        self.assertEqual(set(NETWORK), expected)

    def test_lines_are_connected_by_interchanges(self):
        result = bfs(NETWORK, "شبرا الخيمة", "المنيب")
        self.assertIsNotNone(result)
        self.assertIn("الشهداء", result[0])
        self.assertIn("السادات", result[0])

    def test_bfs_finds_line_one_route(self):
        result = bfs(NETWORK, "حلوان", "المرج الجديدة")
        self.assertIsNotNone(result)
        self.assertEqual(len(result[0]) - 1, 34)

    def test_ucs_cost_matches_returned_path(self):
        result = ucs(NETWORK, "حلوان", "محور روض الفرج")
        self.assertIsNotNone(result)
        path, cost, _ = result
        self.assertEqual(path[0], "حلوان")
        self.assertEqual(path[-1], "محور روض الفرج")
        self.assertEqual(cost, sum(NETWORK[a][b] for a, b in zip(path, path[1:])))

    def test_same_start_and_goal(self):
        self.assertEqual(bfs(NETWORK, "السادات", "السادات")[0], ["السادات"])

    def test_bfs_minimizes_stops_and_ucs_minimizes_cost(self):
        graph = {"أ": {"ب": 9, "ج": 1}, "ب": {"أ": 9, "د": 9},
                 "ج": {"أ": 1, "هـ": 1}, "هـ": {"ج": 1, "د": 1},
                 "د": {"ب": 9, "هـ": 1}}
        self.assertEqual(bfs(graph, "أ", "د")[0], ["أ", "ب", "د"])
        self.assertEqual(ucs(graph, "أ", "د")[:2], (["أ", "ج", "هـ", "د"], 3))

if __name__ == "__main__":
    unittest.main()