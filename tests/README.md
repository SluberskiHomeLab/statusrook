# Test layout

|Directory|Purpose|
|---|---|
|integration|Real PostgreSQL roles, queue, auth and API boundaries|
|providers|Adapter conformance and replay behavior|
|fixtures|Synthetic payloads only|
|e2e|Browser journeys and accessibility checks|
|upgrade|Migration interruption, recovery and historical snapshots|
|performance|Scheduler fairness, resource limits and soak tests|

Keep unit tests near the relevant source. Pull-request checks must not require external service accounts or contact live providers.
