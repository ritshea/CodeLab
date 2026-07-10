# Forward chaining rule system example
class RuleEngine:
    def __init__(self):
        self.facts = set()
        self.rules = []
    def add_rule(self, conditions, conclusion):
        self.rules.append((conditions, conclusion))