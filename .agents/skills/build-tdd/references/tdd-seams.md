# Public Seams and Good Tests

- Test behavior through the public interface (CLI args + output, or public function inputs + return values), never private helper internals.
- Use known literal expected values, not values recomputed with the same formula as the code under test.
- Mock only external boundaries (network, clock, external APIs). For local CLIs and file tools, use a real temporary directory (`os.tmpdir()`).
- Keep one slice small enough to verify in seconds.
