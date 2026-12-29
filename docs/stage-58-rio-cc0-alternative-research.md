# Stage 58 — Rio alternatives with simpler reuse terms

Date: 29 December 2026

## Objective
Find Rio hero alternatives with directly inspectable pixels and simpler reuse terms than the prior CC BY-SA 4.0 candidate.

## Candidate A — CC0 1.0 landscape photograph (preferred research candidate)
- File: https://commons.wikimedia.org/wiki/File:Sugarloaf_Mountain,_Rio_de_Janeiro,_Brazil.jpg
- Author: Wilfredo Rodríguez (Wilfredor); own work; photograph dated 3 June 2023.
- Commons records original dimensions 7,482 × 4,629 px (23.53 MB).
- Licence: CC0 1.0 Universal Public Domain Dedication. The file page states that the work is dedicated to the public domain and may be copied, modified, distributed and used commercially without asking permission, to the extent allowed by law.
- Opened the 1,280 × 792 px preview and visually inspected it. It shows Sugarloaf Mountain prominently on the right, Guanabara Bay and distant hills/city on the left, with forested foreground. The source page identifies Rio de Janeiro and Sugarloaf Mountain and marks it as a Commons Quality image.
- Composition has a large, relatively open sky/left-side area that may accommodate hero text with the current left-to-right dark gradient. The mountain occupies much of the right side. This is a credible candidate for a desktop hero, but actual CSS crop and mobile layout have not been rendered or tested.
- CC0 removes the attribution and ShareAlike obligations that complicated the previous candidate. Crediting the photographer and linking the Commons page is still recommended as good practice. Other rights and accuracy should not be inferred beyond the source record.

## Candidate B — public-domain Botafogo panorama (secondary)
- File: https://commons.wikimedia.org/wiki/File:Botafogo180o_M.jpg
- Author: Luis Rizo; source field says photographed and prepared by the author.
- Commons records 2,451 × 637 px (370 KB), with a panoramic view of Botafogo Bay and beach, Sugarloaf Mountain and Rio de Janeiro.
- Opened and visually inspected the 960 × 249 px preview. It clearly shows the curved Botafogo beach, bay, boats, city buildings and Sugarloaf Mountain.
- Commons records the author releasing the work into the public domain worldwide, without conditions except where required by law.
- The panorama's very wide, shallow 3.85:1 aspect ratio is suitable as a wide banner concept but is likely to crop poorly in a tall mobile hero. Its 637 px source height also offers less flexibility than Candidate A. Keep as a secondary option, not preferred.

## Comparison with previous candidate
- Donatas Dabravolskas' Botafogo Beach Aerial View and Sugarloaf Mountain remains a strong, visually verified subject match, but its CC BY-SA 4.0 adaptation/attribution obligations remain more involved.
- Candidate A has much higher original resolution, an inspected preview, a direct Rio/Sugarloaf subject description and CC0 terms. It is the strongest current research candidate.
- Candidate B is a genuine panoramic Botafogo composition, but is constrained by its low height and very wide aspect ratio.

## Production decision
- Candidate A: **preferred for the next preview test; not yet production-approved**. The preview has been visually inspected, but the original file has not been downloaded and actual desktop/mobile CSS crops have not been rendered. No production attribution or image URL changed.
- Candidate B: **secondary / not preferred** due to mobile crop and source-height limitations.
- Existing Rio hero CSS remains unchanged. No production deployment is claimed.

## Sources
- Candidate A Commons file page: https://commons.wikimedia.org/wiki/File:Sugarloaf_Mountain,_Rio_de_Janeiro,_Brazil.jpg
- CC0 1.0 deed: https://creativecommons.org/publicdomain/zero/1.0/
- Candidate B Commons file page: https://commons.wikimedia.org/wiki/File:Botafogo180o_M.jpg

## Readiness
Overall website readiness remains **66%**. Stage 58 finds a promising, simpler-licence image but does not close responsive rendering, full original-file validation, or the other destination image and launch-readiness gates.

## Next milestone
Stage 59: test Candidate A against the actual Rio hero at desktop and mobile breakpoints, preferably by obtaining the original file and generating local crop previews; if pixel retrieval remains unavailable, keep the candidate pending and do not change production CSS.
