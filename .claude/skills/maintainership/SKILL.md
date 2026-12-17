---
name: maintainership
description: "Prepare and review the long-term maintainer experience of an open-source project after its first usable release. Use when setting contribution rules, issue intake, release cadence, support expectations, or project health practices. Do NOT use for implementing product features or replacing a security incident response."
disable-model-invocation: true
---

# Maintainership

Open source is a relationship with future contributors and users. Make the project easy to understand, safe to change, and honest about the attention it can receive.

## Maintainer surface

Check that the repository has an accurate:

- README with user outcome, quickstart, limits, and support path
- CONTRIBUTING guide with setup, checks, branch and review expectations
- CODE_OF_CONDUCT with an actual reporting path
- SECURITY policy with private reporting instructions when needed
- issue forms that collect reproduction context and avoid duplicate noise
- pull request template with evidence and risk
- changelog or release notes convention
- ownership and review expectations for sensitive areas
- compatibility and deprecation policy
- decision record location and architecture update rule

## Workflow

1. Walk the project as a first-time user, contributor, reporter, and maintainer.
2. Try to answer: what is this, how do I use it, how do I change it, how do I report a problem, and what happens next?
3. Replace implied tribal knowledge with short documented rules.
4. Make automation enforce only what can be checked reliably. Keep judgment in review.
5. Separate promises from aspirations. Do not publish response times, support guarantees, or roadmap dates without an owner.
6. Define a small release routine: verify, review changelog, inspect diff, tag, publish notes, and record known risks.
7. Revisit the maintainer surface after meaningful changes, not only at launch.

## Output

End with:

- Maintainer readiness: `READY`, `NEEDS WORK`, or `BLOCKED`.
- Missing public contract items.
- The smallest contributor-friendly improvement.
- The next release or maintenance action.
