# Development work by epic

This index maps the initial planning IDs to issues. Follow the epic headings for current open work and the [milestones](https://github.com/statusrook/statusrook/milestones) for release progress. Hours are initial estimates for focused work.

|Milestone|Issues|Hours|
|---|---:|---:|
|[M0 · Decisions and feasibility](https://github.com/statusrook/statusrook/milestone/1)|7|49|
|[M1 · Secure foundation](https://github.com/statusrook/statusrook/milestone/2)|13|128|
|[M2 · Polling and incident processing](https://github.com/statusrook/statusrook/milestone/3)|14|150|
|[M3 · Private pilot](https://github.com/statusrook/statusrook/milestone/4)|14|148|
|[M4 · Feature complete beta](https://github.com/statusrook/statusrook/milestone/5)|18|160|
|[M5 · Catalog and launch preparation](https://github.com/statusrook/statusrook/milestone/6)|22|302|
|[M6 · Stable release](https://github.com/statusrook/statusrook/milestone/7)|5|54|
|[M7 · Future options](https://github.com/statusrook/statusrook/milestone/8)|4|48|

## [Foundation](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FFoundation%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[A01 · Set repository boundaries and controls](https://github.com/statusrook/statusrook/issues/1)|M0|P0|6|—|
|[A02 · Confirm licenses and contribution rules](https://github.com/statusrook/statusrook/issues/2)|M0|P0|5|[A01](https://github.com/statusrook/statusrook/issues/1)|
|[A03 · Resolve publisher namespace and costs](https://github.com/statusrook/statusrook/issues/3)|M0|P0|4|[A01](https://github.com/statusrook/statusrook/issues/1)|
|[A04 · Pin workspace and runtime matrix](https://github.com/statusrook/statusrook/issues/4)|M0|P0|8|[A01](https://github.com/statusrook/statusrook/issues/1)|

## [Feasibility](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FFeasibility%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[A05 · Prove auth adapter boundaries](https://github.com/statusrook/statusrook/issues/5)|M0|P0|10|[A04](https://github.com/statusrook/statusrook/issues/4)|
|[A06 · Prove restricted queue startup](https://github.com/statusrook/statusrook/issues/6)|M0|P0|8|[A04](https://github.com/statusrook/statusrook/issues/4)|
|[A07 · Review ten pilot sources](https://github.com/statusrook/statusrook/issues/7)|M0|P0|8|[A02](https://github.com/statusrook/statusrook/issues/2)|

## [Storage](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FStorage%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[D01 · Build reviewed migration lifecycle](https://github.com/statusrook/statusrook/issues/8)|M1|P0|8|[A04](https://github.com/statusrook/statusrook/issues/4)|
|[D02 · Create auth and settings schema](https://github.com/statusrook/statusrook/issues/9)|M1|P0|10|[D01](https://github.com/statusrook/statusrook/issues/8), [A05](https://github.com/statusrook/statusrook/issues/5)|
|[D03 · Model catalog and monitor periods](https://github.com/statusrook/statusrook/issues/10)|M1|P0|12|[D01](https://github.com/statusrook/statusrook/issues/8)|
|[D04 · Model observations, leases and events](https://github.com/statusrook/statusrook/issues/11)|M1|P0|12|[D03](https://github.com/statusrook/statusrook/issues/10)|
|[D05 · Model queue and notification intents](https://github.com/statusrook/statusrook/issues/12)|M1|P0|10|[D02](https://github.com/statusrook/statusrook/issues/9), [D04](https://github.com/statusrook/statusrook/issues/11), [A06](https://github.com/statusrook/statusrook/issues/6)|

## [Security](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FSecurity%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[D06 · Apply minimum database grants](https://github.com/statusrook/statusrook/issues/13)|M1|P0|8|[D05](https://github.com/statusrook/statusrook/issues/12)|
|[D09 · Build versioned secret storage](https://github.com/statusrook/statusrook/issues/16)|M1|P0|10|[D02](https://github.com/statusrook/statusrook/issues/9)|

## [Platform](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FPlatform%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[D07 · Stand up API and client shell](https://github.com/statusrook/statusrook/issues/14)|M1|P0|8|[A04](https://github.com/statusrook/statusrook/issues/4)|
|[D08 · Create development Compose workflow](https://github.com/statusrook/statusrook/issues/15)|M1|P0|8|[D07](https://github.com/statusrook/statusrook/issues/14), [D06](https://github.com/statusrook/statusrook/issues/13)|

## [Identity](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FIdentity%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[D10 · Claim and recover first administrator](https://github.com/statusrook/statusrook/issues/17)|M1|P0|12|[D08](https://github.com/statusrook/statusrook/issues/15), [D09](https://github.com/statusrook/statusrook/issues/16)|
|[D11 · Enforce session, CSRF and RBAC](https://github.com/statusrook/statusrook/issues/18)|M1|P0|12|[D10](https://github.com/statusrook/statusrook/issues/17)|
|[D12 · Manage users and settings](https://github.com/statusrook/statusrook/issues/19)|M1|P0|10|[D11](https://github.com/statusrook/statusrook/issues/18)|
|[F08 · Verify generic OIDC flow](https://github.com/statusrook/statusrook/issues/56)|M4|P0|14|[P14](https://github.com/statusrook/statusrook/issues/48), [A05](https://github.com/statusrook/statusrook/issues/5)|
|[F09 · Manage OIDC bindings and fallback](https://github.com/statusrook/statusrook/issues/57)|M4|P1|8|[F08](https://github.com/statusrook/statusrook/issues/56)|

## [Delivery](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FDelivery%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[D13 · Configure PR and staging checks](https://github.com/statusrook/statusrook/issues/20)|M1|P0|8|[A04](https://github.com/statusrook/statusrook/issues/4), [A03](https://github.com/statusrook/statusrook/issues/3)|
|[F18 · Publish beta and signed evidence](https://github.com/statusrook/statusrook/issues/66)|M4|P0|12|[P14](https://github.com/statusrook/statusrook/issues/48), [D13](https://github.com/statusrook/statusrook/issues/20)|
|[B25 · Export signed release content](https://github.com/statusrook/statusrook/issues/87)|M5|P0|10|[F18](https://github.com/statusrook/statusrook/issues/66)|
|[B26 · Rehearse stable promotion](https://github.com/statusrook/statusrook/issues/88)|M5|P0|14|[B25](https://github.com/statusrook/statusrook/issues/87)|
|[X03 · Evaluate optional GHCR mirror](https://github.com/statusrook/statusrook/issues/96)|M7|P2|8|[G05](https://github.com/statusrook/statusrook/issues/93)|

## [Catalog](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FCatalog%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[C01 · Validate YAML and generate catalog](https://github.com/statusrook/statusrook/issues/21)|M2|P0|10|[A07](https://github.com/statusrook/statusrook/issues/7), [D03](https://github.com/statusrook/statusrook/issues/10)|
|[C05 · Synchronize catalog and dimensions](https://github.com/statusrook/statusrook/issues/25)|M2|P0|8|[C01](https://github.com/statusrook/statusrook/issues/21), [D06](https://github.com/statusrook/statusrook/issues/13)|
|[F07 · Restrict local provider mounts](https://github.com/statusrook/statusrook/issues/55)|M4|P1|8|[F05](https://github.com/statusrook/statusrook/issues/53), [F06](https://github.com/statusrook/statusrook/issues/54)|
|[B23 · Freeze release catalog](https://github.com/statusrook/statusrook/issues/85)|M5|P0|10|[B01](https://github.com/statusrook/statusrook/issues/67), [B02](https://github.com/statusrook/statusrook/issues/68), [B03](https://github.com/statusrook/statusrook/issues/69), [B04](https://github.com/statusrook/statusrook/issues/70), [B05](https://github.com/statusrook/statusrook/issues/71), [B06](https://github.com/statusrook/statusrook/issues/72), [B07](https://github.com/statusrook/statusrook/issues/73), [B08](https://github.com/statusrook/statusrook/issues/74), [B09](https://github.com/statusrook/statusrook/issues/75), [B10](https://github.com/statusrook/statusrook/issues/76), [B11](https://github.com/statusrook/statusrook/issues/77), [B12](https://github.com/statusrook/statusrook/issues/78), [B13](https://github.com/statusrook/statusrook/issues/79), [B14](https://github.com/statusrook/statusrook/issues/80), [B15](https://github.com/statusrook/statusrook/issues/81), [B16](https://github.com/statusrook/statusrook/issues/82), [B17](https://github.com/statusrook/statusrook/issues/83), [B18](https://github.com/statusrook/statusrook/issues/84)|

## [Transport](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FTransport%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[C02 · Implement controlled HTTP transport](https://github.com/statusrook/statusrook/issues/22)|M2|P0|14|[A04](https://github.com/statusrook/statusrook/issues/4)|

## [Polling](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FPolling%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[C03 · Schedule bounded source leases](https://github.com/statusrook/statusrook/issues/23)|M2|P0|12|[C02](https://github.com/statusrook/statusrook/issues/22), [D04](https://github.com/statusrook/statusrook/issues/11)|
|[C04 · Handle conditional reads and backoff](https://github.com/statusrook/statusrook/issues/24)|M2|P0|10|[C03](https://github.com/statusrook/statusrook/issues/23)|

## [Adapters](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FAdapters%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[C06 · Normalize Statuspage v2](https://github.com/statusrook/statusrook/issues/26)|M2|P0|10|[C01](https://github.com/statusrook/statusrook/issues/21), [C02](https://github.com/statusrook/statusrook/issues/22)|
|[C07 · Parse RSS and Atom feeds](https://github.com/statusrook/statusrook/issues/27)|M2|P0|10|[C01](https://github.com/statusrook/statusrook/issues/21), [C02](https://github.com/statusrook/statusrook/issues/22)|
|[C08 · Parse Google Cloud incident data](https://github.com/statusrook/statusrook/issues/28)|M2|P0|8|[C01](https://github.com/statusrook/statusrook/issues/21), [C02](https://github.com/statusrook/statusrook/issues/22)|
|[C09 · Parse Instatus versions](https://github.com/statusrook/statusrook/issues/29)|M2|P0|6|[C01](https://github.com/statusrook/statusrook/issues/21), [C02](https://github.com/statusrook/statusrook/issues/22)|
|[F01 · Add constrained JSON field mapping](https://github.com/statusrook/statusrook/issues/49)|M4|P1|8|[P14](https://github.com/statusrook/statusrook/issues/48)|
|[F02 · Support Better Stack public data](https://github.com/statusrook/statusrook/issues/50)|M4|P1|6|[F01](https://github.com/statusrook/statusrook/issues/49)|
|[F03 · Support AWS public events](https://github.com/statusrook/statusrook/issues/51)|M4|P1|8|[P14](https://github.com/statusrook/statusrook/issues/48), [C07](https://github.com/statusrook/statusrook/issues/27)|
|[F04 · Support Azure public events](https://github.com/statusrook/statusrook/issues/52)|M4|P1|6|[P14](https://github.com/statusrook/statusrook/issues/48), [C07](https://github.com/statusrook/statusrook/issues/27)|
|[F05 · Register custom API adapter](https://github.com/statusrook/statusrook/issues/53)|M4|P1|8|[F01](https://github.com/statusrook/statusrook/issues/49)|
|[F06 · Constrain exceptional HTML parser](https://github.com/statusrook/statusrook/issues/54)|M4|P1|8|[F01](https://github.com/statusrook/statusrook/issues/49)|

## [Normalization](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FNormalization%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[C10 · Commit incident revisions and transitions](https://github.com/statusrook/statusrook/issues/30)|M2|P0|14|[D04](https://github.com/statusrook/statusrook/issues/11), [C04](https://github.com/statusrook/statusrook/issues/24), [C05](https://github.com/statusrook/statusrook/issues/25), [C06](https://github.com/statusrook/statusrook/issues/26)|
|[C11 · Compute impact, coverage and gaps](https://github.com/statusrook/statusrook/issues/31)|M2|P0|10|[C10](https://github.com/statusrook/statusrook/issues/30)|

## [Operations](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FOperations%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[C12 · Report collector health independently](https://github.com/statusrook/statusrook/issues/32)|M2|P0|8|[C11](https://github.com/statusrook/statusrook/issues/31)|
|[P11 · Expose health and delivery history](https://github.com/statusrook/statusrook/issues/45)|M3|P0|10|[P10](https://github.com/statusrook/statusrook/issues/44), [C12](https://github.com/statusrook/statusrook/issues/32)|
|[F16 · Enforce retention and resource bounds](https://github.com/statusrook/statusrook/issues/64)|M4|P1|10|[P14](https://github.com/statusrook/statusrook/issues/48)|

## [Providers](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FProviders%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[C13 · Accept pilot batch P1](https://github.com/statusrook/statusrook/issues/33)|M2|P0|14|[C10](https://github.com/statusrook/statusrook/issues/30), [A07](https://github.com/statusrook/statusrook/issues/7)|
|[C14 · Accept pilot batch P2](https://github.com/statusrook/statusrook/issues/34)|M2|P0|16|[C07](https://github.com/statusrook/statusrook/issues/27), [C08](https://github.com/statusrook/statusrook/issues/28), [C09](https://github.com/statusrook/statusrook/issues/29), [C10](https://github.com/statusrook/statusrook/issues/30), [A07](https://github.com/statusrook/statusrook/issues/7)|
|[B01 · Qualify provider batch B01](https://github.com/statusrook/statusrook/issues/67)|M5|P0|18|[F02](https://github.com/statusrook/statusrook/issues/50), [F03](https://github.com/statusrook/statusrook/issues/51), [F04](https://github.com/statusrook/statusrook/issues/52), [F07](https://github.com/statusrook/statusrook/issues/55)|
|[B02 · Qualify provider batch B02](https://github.com/statusrook/statusrook/issues/68)|M5|P0|14|[F02](https://github.com/statusrook/statusrook/issues/50), [F03](https://github.com/statusrook/statusrook/issues/51), [F04](https://github.com/statusrook/statusrook/issues/52), [F07](https://github.com/statusrook/statusrook/issues/55)|
|[B03 · Qualify provider batch B03](https://github.com/statusrook/statusrook/issues/69)|M5|P0|14|[F02](https://github.com/statusrook/statusrook/issues/50), [F03](https://github.com/statusrook/statusrook/issues/51), [F04](https://github.com/statusrook/statusrook/issues/52), [F07](https://github.com/statusrook/statusrook/issues/55)|
|[B04 · Qualify provider batch B04](https://github.com/statusrook/statusrook/issues/70)|M5|P0|14|[F02](https://github.com/statusrook/statusrook/issues/50), [F03](https://github.com/statusrook/statusrook/issues/51), [F04](https://github.com/statusrook/statusrook/issues/52), [F07](https://github.com/statusrook/statusrook/issues/55)|
|[B05 · Qualify provider batch B05](https://github.com/statusrook/statusrook/issues/71)|M5|P0|14|[F02](https://github.com/statusrook/statusrook/issues/50), [F03](https://github.com/statusrook/statusrook/issues/51), [F04](https://github.com/statusrook/statusrook/issues/52), [F07](https://github.com/statusrook/statusrook/issues/55)|
|[B06 · Qualify provider batch B06](https://github.com/statusrook/statusrook/issues/72)|M5|P0|14|[F02](https://github.com/statusrook/statusrook/issues/50), [F03](https://github.com/statusrook/statusrook/issues/51), [F04](https://github.com/statusrook/statusrook/issues/52), [F07](https://github.com/statusrook/statusrook/issues/55)|
|[B07 · Qualify provider batch B07](https://github.com/statusrook/statusrook/issues/73)|M5|P0|14|[F02](https://github.com/statusrook/statusrook/issues/50), [F03](https://github.com/statusrook/statusrook/issues/51), [F04](https://github.com/statusrook/statusrook/issues/52), [F07](https://github.com/statusrook/statusrook/issues/55)|
|[B08 · Qualify provider batch B08](https://github.com/statusrook/statusrook/issues/74)|M5|P0|14|[F02](https://github.com/statusrook/statusrook/issues/50), [F03](https://github.com/statusrook/statusrook/issues/51), [F04](https://github.com/statusrook/statusrook/issues/52), [F07](https://github.com/statusrook/statusrook/issues/55)|
|[B09 · Qualify provider batch B09](https://github.com/statusrook/statusrook/issues/75)|M5|P0|14|[F02](https://github.com/statusrook/statusrook/issues/50), [F03](https://github.com/statusrook/statusrook/issues/51), [F04](https://github.com/statusrook/statusrook/issues/52), [F07](https://github.com/statusrook/statusrook/issues/55)|
|[B10 · Qualify provider batch B10](https://github.com/statusrook/statusrook/issues/76)|M5|P0|14|[F02](https://github.com/statusrook/statusrook/issues/50), [F03](https://github.com/statusrook/statusrook/issues/51), [F04](https://github.com/statusrook/statusrook/issues/52), [F07](https://github.com/statusrook/statusrook/issues/55)|
|[B11 · Qualify provider batch B11](https://github.com/statusrook/statusrook/issues/77)|M5|P0|14|[F02](https://github.com/statusrook/statusrook/issues/50), [F03](https://github.com/statusrook/statusrook/issues/51), [F04](https://github.com/statusrook/statusrook/issues/52), [F07](https://github.com/statusrook/statusrook/issues/55)|
|[B12 · Qualify provider batch B12](https://github.com/statusrook/statusrook/issues/78)|M5|P0|14|[F02](https://github.com/statusrook/statusrook/issues/50), [F03](https://github.com/statusrook/statusrook/issues/51), [F04](https://github.com/statusrook/statusrook/issues/52), [F07](https://github.com/statusrook/statusrook/issues/55)|
|[B13 · Qualify provider batch B13](https://github.com/statusrook/statusrook/issues/79)|M5|P0|14|[F02](https://github.com/statusrook/statusrook/issues/50), [F03](https://github.com/statusrook/statusrook/issues/51), [F04](https://github.com/statusrook/statusrook/issues/52), [F07](https://github.com/statusrook/statusrook/issues/55)|
|[B14 · Qualify provider batch B14](https://github.com/statusrook/statusrook/issues/80)|M5|P0|14|[F02](https://github.com/statusrook/statusrook/issues/50), [F03](https://github.com/statusrook/statusrook/issues/51), [F04](https://github.com/statusrook/statusrook/issues/52), [F07](https://github.com/statusrook/statusrook/issues/55)|
|[B15 · Qualify provider batch B15](https://github.com/statusrook/statusrook/issues/81)|M5|P0|14|[F02](https://github.com/statusrook/statusrook/issues/50), [F03](https://github.com/statusrook/statusrook/issues/51), [F04](https://github.com/statusrook/statusrook/issues/52), [F07](https://github.com/statusrook/statusrook/issues/55)|
|[B16 · Qualify provider batch B16](https://github.com/statusrook/statusrook/issues/82)|M5|P0|14|[F02](https://github.com/statusrook/statusrook/issues/50), [F03](https://github.com/statusrook/statusrook/issues/51), [F04](https://github.com/statusrook/statusrook/issues/52), [F07](https://github.com/statusrook/statusrook/issues/55)|
|[B17 · Qualify provider batch B17](https://github.com/statusrook/statusrook/issues/83)|M5|P0|14|[F02](https://github.com/statusrook/statusrook/issues/50), [F03](https://github.com/statusrook/statusrook/issues/51), [F04](https://github.com/statusrook/statusrook/issues/52), [F07](https://github.com/statusrook/statusrook/issues/55)|
|[B18 · Qualify provider batch B18](https://github.com/statusrook/statusrook/issues/84)|M5|P0|14|[F02](https://github.com/statusrook/statusrook/issues/50), [F03](https://github.com/statusrook/statusrook/issues/51), [F04](https://github.com/statusrook/statusrook/issues/52), [F07](https://github.com/statusrook/statusrook/issues/55)|

## [Dashboard](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FDashboard%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[P01 · Build catalog search and monitor editor](https://github.com/statusrook/statusrook/issues/35)|M3|P0|10|[D12](https://github.com/statusrook/statusrook/issues/19), [C05](https://github.com/statusrook/statusrook/issues/25)|
|[P02 · Complete resumable wizard](https://github.com/statusrook/statusrook/issues/36)|M3|P0|8|[P01](https://github.com/statusrook/statusrook/issues/35), [D10](https://github.com/statusrook/statusrook/issues/17)|
|[P03 · Render evidence-aware overview](https://github.com/statusrook/statusrook/issues/37)|M3|P0|12|[P01](https://github.com/statusrook/statusrook/issues/35), [C11](https://github.com/statusrook/statusrook/issues/31)|
|[P04 · Stream authorized changes](https://github.com/statusrook/statusrook/issues/38)|M3|P0|8|[P03](https://github.com/statusrook/statusrook/issues/37)|
|[P05 · Display timeline and planned maintenance](https://github.com/statusrook/statusrook/issues/39)|M3|P0|12|[P03](https://github.com/statusrook/statusrook/issues/37), [C10](https://github.com/statusrook/statusrook/issues/30)|

## [Alerts](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FAlerts%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[P06 · Evaluate event and health rules](https://github.com/statusrook/statusrook/issues/40)|M3|P0|12|[D05](https://github.com/statusrook/statusrook/issues/12), [C12](https://github.com/statusrook/statusrook/issues/32)|
|[P07 · Dispatch durable deliveries](https://github.com/statusrook/statusrook/issues/41)|M3|P0|12|[P06](https://github.com/statusrook/statusrook/issues/40), [D09](https://github.com/statusrook/statusrook/issues/16)|
|[P08 · Deliver through SMTP](https://github.com/statusrook/statusrook/issues/42)|M3|P0|10|[P07](https://github.com/statusrook/statusrook/issues/41), [C02](https://github.com/statusrook/statusrook/issues/22)|
|[P09 · Deliver signed generic webhooks](https://github.com/statusrook/statusrook/issues/43)|M3|P0|8|[P07](https://github.com/statusrook/statusrook/issues/41), [C02](https://github.com/statusrook/statusrook/issues/22)|
|[P10 · Edit rules and destinations](https://github.com/statusrook/statusrook/issues/44)|M3|P0|12|[P08](https://github.com/statusrook/statusrook/issues/42), [P09](https://github.com/statusrook/statusrook/issues/43), [P01](https://github.com/statusrook/statusrook/issues/35)|
|[F12 · Send Slack alerts](https://github.com/statusrook/statusrook/issues/60)|M4|P1|6|[P14](https://github.com/statusrook/statusrook/issues/48)|
|[F13 · Send Discord alerts](https://github.com/statusrook/statusrook/issues/61)|M4|P1|6|[P14](https://github.com/statusrook/statusrook/issues/48)|
|[F14 · Send Teams Workflow cards](https://github.com/statusrook/statusrook/issues/62)|M4|P1|8|[P14](https://github.com/statusrook/statusrook/issues/48)|

## [Deployment](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FDeployment%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[P12 · Package first-run production Compose](https://github.com/statusrook/statusrook/issues/46)|M3|P0|12|[D13](https://github.com/statusrook/statusrook/issues/20), [D08](https://github.com/statusrook/statusrook/issues/15), [D10](https://github.com/statusrook/statusrook/issues/17)|
|[P13 · Practice backup and private restore](https://github.com/statusrook/statusrook/issues/47)|M3|P0|10|[P12](https://github.com/statusrook/statusrook/issues/46), [P11](https://github.com/statusrook/statusrook/issues/45)|
|[F17 · Qualify external PostgreSQL and proxies](https://github.com/statusrook/statusrook/issues/65)|M4|P1|10|[P14](https://github.com/statusrook/statusrook/issues/48)|

## [Pilot](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FPilot%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[P14 · Run seven-day private pilot](https://github.com/statusrook/statusrook/issues/48)|M3|P0|12|[C13](https://github.com/statusrook/statusrook/issues/33), [C14](https://github.com/statusrook/statusrook/issues/34), [P02](https://github.com/statusrook/statusrook/issues/36), [P04](https://github.com/statusrook/statusrook/issues/38), [P05](https://github.com/statusrook/statusrook/issues/39), [P13](https://github.com/statusrook/statusrook/issues/47)|

## [Reports](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FReports%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[F10 · Calculate observed history](https://github.com/statusrook/statusrook/issues/58)|M4|P1|12|[P14](https://github.com/statusrook/statusrook/issues/48), [C11](https://github.com/statusrook/statusrook/issues/31)|
|[F11 · Ship reports and safe CSV](https://github.com/statusrook/statusrook/issues/59)|M4|P1|10|[F10](https://github.com/statusrook/statusrook/issues/58)|

## [API](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FAPI%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[F15 · Complete versioned REST and token scopes](https://github.com/statusrook/statusrook/issues/63)|M4|P0|12|[F11](https://github.com/statusrook/statusrook/issues/59), [F09](https://github.com/statusrook/statusrook/issues/57), [P04](https://github.com/statusrook/statusrook/issues/38)|

## [Performance](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FPerformance%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[B24 · Measure resource and reliability targets](https://github.com/statusrook/statusrook/issues/86)|M5|P0|12|[B23](https://github.com/statusrook/statusrook/issues/85), [F16](https://github.com/statusrook/statusrook/issues/64)|

## [Assurance](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FAssurance%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[G01 · Review threat model and disclosure route](https://github.com/statusrook/statusrook/issues/89)|M6|P0|12|[B24](https://github.com/statusrook/statusrook/issues/86), [F12](https://github.com/statusrook/statusrook/issues/60), [F13](https://github.com/statusrook/statusrook/issues/61), [F14](https://github.com/statusrook/statusrook/issues/62), [F15](https://github.com/statusrook/statusrook/issues/63), [F17](https://github.com/statusrook/statusrook/issues/65)|
|[G02 · Qualify release candidate on both architectures](https://github.com/statusrook/statusrook/issues/90)|M6|P0|12|[G01](https://github.com/statusrook/statusrook/issues/89), [B26](https://github.com/statusrook/statusrook/issues/88)|
|[G03 · Complete browser and accessibility checks](https://github.com/statusrook/statusrook/issues/91)|M6|P0|10|[G01](https://github.com/statusrook/statusrook/issues/89)|

## [Documentation](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FDocumentation%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[G04 · Prepare public docs and support material](https://github.com/statusrook/statusrook/issues/92)|M6|P0|12|[B23](https://github.com/statusrook/statusrook/issues/85), [F17](https://github.com/statusrook/statusrook/issues/65), [F15](https://github.com/statusrook/statusrook/issues/63)|

## [Release](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FRelease%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[G05 · Promote stable public release](https://github.com/statusrook/statusrook/issues/93)|M6|P0|8|[G02](https://github.com/statusrook/statusrook/issues/90), [G03](https://github.com/statusrook/statusrook/issues/91), [G04](https://github.com/statusrook/statusrook/issues/92)|

## [Scale](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FScale%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[X01 · Explore 2,000 enabled sources](https://github.com/statusrook/statusrook/issues/94)|M7|P2|16|[G05](https://github.com/statusrook/statusrook/issues/93)|

## [Community](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FCommunity%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[X02 · Expand beyond first 100 providers](https://github.com/statusrook/statusrook/issues/95)|M7|P2|12|[G05](https://github.com/statusrook/statusrook/issues/93)|

## [UX](https://github.com/statusrook/statusrook/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22epic%2FUX%22)

|Issue|Phase|Priority|Hours|Prerequisites|
|---|---|---|---:|---|
|[X04 · Evaluate personal dashboards](https://github.com/statusrook/statusrook/issues/97)|M7|P2|12|[G05](https://github.com/statusrook/statusrook/issues/93)|
