import unittest
import yaml
from contracts import DefinitionLoader


class ProviderTests(unittest.TestCase):
    def test_valid(self):
        self.assertEqual(yaml.load("name: example", Loader=DefinitionLoader), {"name": "example"})

    def test_rejected(self):
        for sample in ["id: a\nid: b", "name: &name abc", "name: !!str test",
                       "prototype: test", "__proto__: {}", "constructor: {}", "2: test"]:
            with self.subTest(sample=sample), self.assertRaises(ValueError):
                yaml.load(sample, Loader=DefinitionLoader)


if __name__ == "__main__":
    unittest.main()
