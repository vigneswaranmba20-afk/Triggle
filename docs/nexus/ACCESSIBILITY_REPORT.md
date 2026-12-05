# Accessibility and bilingual validation

The construction browser suite exercised eight activities through the deployed-format staging build at 320, 360, 390 and 412 CSS pixels in English and Tamil. It verified blank starts, hidden answers, incorrect placements, progressive hints, using Enter with coordinate fields, explicit reveal, reset, reconnection to saved progress and page overflow. It also exercised touch dragging and mouse dragging. Existing Grade 9, Grade 10 and Class 12 browser suites checked their lesson navigation, diagrams and formulas. The Class 12 suite included a landscape viewport. The Class 9 midpoint card passed a staged Tamil reflow check at 320 CSS pixels with 200% root text size and reopened offline.

A direct-input target is 44 CSS pixels. Derived points are labelled and lack input targets. Coordinate entry remains available by keyboard, with the target point named on its fieldset. Feedback uses a status region, graph descriptions update with coordinate changes, and the full mathematical expressions use rendered KaTeX. The new construction workflow uses no animation and respects reduced motion without a special interaction mode.

Manual screen-reader testing, physical low-cost Android device checks and independent Tamil editorial sign-off are still pending. Textbook terminology was consulted through Drive extraction, which does not substitute for review of all rendered source pages.

## Representative views

All screenshots use Chromium mobile emulation at 390 CSS pixels.

| Lesson | Protected main | NEXUS construction |
| --- | --- | --- |
| Class 9 midpoint | [Before](screenshots/midpoint-before.png) | [After](screenshots/midpoint-after.png) |
| Class 10 slope | [Before](screenshots/slope-before.png) | [After](screenshots/slope-after.png) |
| Class 12 Argand addition | [Before](screenshots/argand-addition-before.png) | [After](screenshots/argand-addition-after.png) |

[Class 12 discovery after the correct prediction](screenshots/argand-addition-discover.png)
