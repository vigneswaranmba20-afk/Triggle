# ZEN MICRO V2.0 · One interaction, one screen

This is a standing acceptance rule for active Grade 10 and Grade 12 interactive mathematics. Apply it to new components and when changing an existing lab, its mathematics, its reader or shared styles. Respect the grade, release and teacher review boundaries of the original route.

## Acceptance

* Test **360 × 802 first**, then **390 × 844** and **412 × 915** CSS pixels in portrait, English and Tamil, Chromium and WebKit. The owner minimum is 360 × 802; do not add lower portrait device profiles to new plans. Retain other qualifying phones, desktop, landscape, large text, keyboard, offline, accessibility and domain tests. Follow the viewport policy in AGENTS.md. Reconcile legacy automated matrices separately without weakening mandatory gates; historical evidence stays intact.
* At normal text size a student can scroll to the instrument once. The essential active controls and current values, visible graph or other mathematical representation, relevant formula, live result, essential instructions and conditions, presets and actions must then stay visible together within one viewport through repeated changes, without further page scrolling or an intrusive selection overlay. Guidance, related derivations and challenges may follow. Confirm that a switch to another method still shows its own inputs and outcome together.
* Measure the visual viewport, safe insets, occupied header and footer, and any actual scroll container. Do not deduct browser chrome again. Test real bounding boxes, hit targets and scroll offsets before and after input. Allow at most one CSS pixel for rounding. A detached result, broken drag, ambiguous diagram, blocked control or incorrect answer blocks release. Record measured exceptions and resolve failures before merge.
* Prefer a short action row and meaningful presets, a proportionate graph with readable labels, then the live formula and inline controls. Let the domain determine the order. Use native controls with names, visible focus and non-colour cues. Aim for 44 CSS pixel hit areas. Provide keyboard alternatives to dragging. Preserve sign, precision, equal axes, diagram scale, exact expressions and undefined cases. Make approximations explicit. Preserve task prompts and full reasoning on the same page.
* Let enlarged text, the keyboard and unusually short screens use natural scrolling. Never clip mathematics, shrink type to evade a test, disable zoom, add a second scrolling editor, force orientation or change global overflow. If an inline design really needs more room, move the existing scene into a same-page dialog with an obvious exit, Escape, focus return, scroll restoration and preserved state. Test both modes.
* Reuse the shared sizing rules in `site/assets/origami.css` and dialog lifecycle in `site/assets/origami.js`. The Chapter 2 reference implementation lives in `development/g12/discovery-labs.js` and `development/g12/library-ch2.css`. The polar graph uses a fixed scale, fine radius and degree steps and removes answer nodes in prediction. Maintain that contract in both the DOM and accessibility tree.

## Regression procedure

Use the pinned Playwright installation and repository build prerequisites. Create an isolated staging directory outside the checkout. Never upload its teacher fixture or copy it into a public deployment.

```bash
stage=$(mktemp -d)
cp -R site "$stage/site"
python development/g12/build.py --production "$stage/site/g12-preview"
for engine in chromium webkit; do
  node site/tools/test_zen_micro_polar.cjs "$stage/site" "$engine" || exit 1
  for language in en ta; do
    node site/tools/test_zen_micro.cjs "$stage/site" "$stage/results" "$engine" "$language" || exit 1
  done
done
```

The workspace runner takes an optional final group argument of `10`, `public` or `teacher` for iteration. A group run uses its own output prefix. Use all groups before integration. The server only reads local staged files. The runner drives the real reader, permits no external unlock and blocks service workers for repeatable asset selection. Keep separate repository offline tests. Never add browser test code to the production bundle.

## Registration and review

1. Start with the route loops in `site/tools/test_zen_micro.cjs`. They enumerate the Grade 10 concept index, released Grade 12 discovery manifest, local teacher lesson registry and workshops. Register additional routes, secondary controls or engines explicitly. Use a distinct kind or scene ID for each additional activity on the same route. A static explanation is not a workspace.
2. Map its complete live region in `essential()`. Include the current mathematical output even when it lies outside the control container. Check the shape against the actual page. Register endpoint and repeated changes in the action section. Require an observable response and add an independent expected result to a domain test. Include a negative or undefined case, reset, hidden answer checks and state restoration where relevant. Use `test_zen_micro_polar.cjs` as a worked example.
3. Inspect the route records and representative before and after images. Check dense labels, minimum and maximum values, long Tamil text, all distinct modes, keyboard focus and touch, including real pointer motion for spatial tools. Check enlarged text separately and record any limits to coverage. A box check alone cannot certify legibility, screen reader output, mathematical validity or learning outcomes.
4. Preserve an inventory with sources, access, route, controls, observed output, tested states, geometry and follow-up. Report the weighted evidence for mobile usability (30%), mathematics (25%), learning and discovery (20%), visual refinement (15%), accessibility (5%) and performance (5%). A target of 9.7/10 never overrides a blocker. Identify unmeasured outcomes explicitly.
5. Run change-specific checks, then the repository-selected HYPERDRIVE plan and required release gates. Verify the exact candidate and dependencies before integration. Verify the published public routes and access restrictions after deployment.

## 637408 · Inline number controls

For an Explore activity with a short sequence of whole numbers, keep the choice on the page. A phone's native select menu can cover the diagram and the previous result. Use the Chapter 2 roots of unity figure in `development/g12/library-ch2.js` as the prototype for new chapters.

* Put the parameter name and a fixed-width current value beside a labelled range input. Provide single-step minus and plus buttons with 44 px targets, localized accessible names and visible boundary states. Preserve keyboard arrows, Home, End and focus at the limits. Allow the controls to wrap at enlarged text sizes.
* Update the value, diagram, exact expression and dependent results together on input. Keep Predict, Reveal and Reset available. Keep the initial value in the control definition. Do not hard-code it again in the lab.
* Keep the main result adjacent to its figure. Place extended reasoning after the result. Allow room for the sticky header when navigating to the disclosure or instrument.
* Register new Explore routes in the discovery manifest. The public ZEN MICRO browser audit checks each registered route for integer menus. Test touch and keyboard changes, both limits, reset, prediction, enlarged text and both languages. For the reference figure, check orders 1 through 12 on the definition and verify the same controls on the formula and theorem pages.
