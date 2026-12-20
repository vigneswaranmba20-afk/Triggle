/* Shared presentation for the existing chapter and concept readers. */
(() => {
  'use strict';

  function conceptLink(index, show) {
    const anchor = document.createElement('a');
    const url = new URL(location.href);
    url.searchParams.set('section', 'concepts');
    url.searchParams.set('concept', String(index));
    url.searchParams.set('lang', document.documentElement.lang);
    anchor.href = url.href;
    anchor.className = 'sp2-nav-button';
    anchor.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      show();
    });
    return anchor;
  }

  function appendConcept(list, link) {
    const item = document.createElement('li');
    const chevron = document.createElement('span');
    chevron.innerHTML = window.TriggleGlyph.icon('chevron');
    chevron.className = 'study-index-chevron';
    chevron.setAttribute('aria-hidden', 'true');
    link.append(chevron);
    item.append(link);
    list.append(item);
  }

  function lessonNavigation(root, ta, previous) {
    const controls = root.querySelector('.sp2-detail-navigation');
    const next = controls.querySelector('[data-top-next]');
    const panel = root.querySelector('[data-panel]');
    controls.querySelector('[data-back-index]').replaceChildren(Jade.glyph('previous'), ta ? 'எல்லாக் கருத்துகளும்' : 'All concepts');
    const position = document.createElement('span');
    position.className = 'study-lesson-count';
    controls.append(position);
    const navigation = document.createElement('nav');
    navigation.className = 'study-lesson-navigation';
    navigation.setAttribute('aria-label', ta ? 'கருத்து வழிசெலுத்தல்' : 'Concept navigation');
    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'study-top-previous';
    back.append(Jade.glyph('previous'), ta ? 'முந்தைய கருத்து' : 'Previous concept');
    back.onclick = previous;
    navigation.append(back, next);
    controls.append(navigation);
    return (index, total) => {
      back.disabled = index <= 0;
      position.textContent = index < 0 ? '' : ta
        ? 'கருத்து ' + (index + 1) + ' / ' + total
        : 'Concept ' + (index + 1) + ' of ' + total;
      // The journey replaces the panel on each lesson. Reuse the bound
      // controls and the renderer's focusable title, including its maths.
      if (index < 0 || panel.contains(controls)) return;
      const heading = panel.querySelector('.sp2-concept-heading');
      // The section label and focusable title belong to the same lesson.
      // Remove both before reusing the navigation on another lesson.
      controls.querySelector('.study-title,.sp2-concept-heading')?.remove();
      controls.querySelector('.study-position')?.remove();
      panel.prepend(controls);
      window.TriggleDiagramGuard?.watchLesson(panel);
      if (heading) navigation.before(heading);
      const key = new URL(location.href).searchParams.get('chapter');
      window.TriggleStudy?.lesson(panel,controls,key,index,ta);
    };
  }

  // Move the assembled workspace so the same input elements and scene state
  // remain live throughout the dialog lifecycle.
  function expandWorkspace(workspace, title, ta) {
    const bar = workspace.querySelector('.study-workspace-actions');
    const expandText = ta ? 'படத்தை விரிவாக்குக' : 'Expand diagram';
    const closeText = ta ? 'விரிவாக்கிய படத்தை மூடுக' : 'Close expanded diagram';
    const expand = document.createElement('button');
    expand.type = 'button';
    expand.className = 'link study-expand';
    expand.textContent = expandText;
    const dialog = document.createElement('dialog');
    if (typeof dialog.showModal !== 'function') return;
    dialog.className = 'study-workspace-dialog';
    dialog.setAttribute('aria-label', title);
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'link';
    close.textContent = ta ? 'மூடுக' : 'Close';
    close.setAttribute('aria-label', closeText);
    close.autofocus = true;
    const header = document.createElement('header');
    header.append(close);
    dialog.append(header);
    workspace.after(dialog);
    bar.prepend(expand);
    expand.setAttribute('aria-haspopup', 'dialog');
    const scrollRoot = workspace.closest('.workspace');
    let scrollPosition;
    expand.onclick = () => {
      scrollPosition = [window.scrollX, window.scrollY, scrollRoot?.scrollTop];
      // Explore may move the scene away from its original (now hidden) card.
      // Keep the dialog and return point beside the current scene.
      workspace.after(dialog);
      dialog.classList.remove('study-away');
      expand.hidden = true;
      dialog.append(workspace);
      dialog.showModal();
      close.focus({preventScroll: true});
    };
    close.onclick = () => dialog.close();
    dialog.addEventListener('close', () => {
      if (!dialog.isConnected) return;
      dialog.before(workspace);
      expand.hidden = false;
      if (scrollRoot) scrollRoot.scrollTop = scrollPosition[2];
      window.scrollTo(scrollPosition[0], scrollPosition[1]);
      expand.focus({preventScroll: true});
    });
  }

  function legacyWorkspaces(panel, ta) {
    for (const scene of panel.querySelectorAll('[data-g10ch4-visual], [data-g10ch2-visual], .g9-investigation-activity')) {
      if (!scene.childElementCount) continue;
      scene.classList.add('study-legacy-scene');
      // Some labs rebuild a stage from scratch on each choice. If the last
      // card shrinks, browsers clamp scrollTop even before its replacement
      // has been measured. Reserve only the portion above the viewport end.
      const reserve = () => {
        const lesson = scene.closest('.lesson-container');
        if (!lesson || scene.closest('dialog') || lesson.clientWidth > 640) return;
        const room = lesson.scrollHeight - lesson.clientHeight - lesson.scrollTop;
        const occupied = Math.max(0, Math.ceil(scene.offsetHeight - Math.max(0,room - 44)));
        if (occupied) scene.style.minBlockSize = occupied + 'px';
      };
      scene.addEventListener('click',reserve,true);
      scene.addEventListener('input',reserve,true);
      // Expand only the spatial or multi-input workspaces that need extra room.
      if (!scene.querySelector('svg') ||
          (!scene.closest('.g10ch4-studio') && scene.querySelectorAll('input[type=range]').length < 2)) continue;
      scene.classList.add('study-workspace');
      const actions = document.createElement('div');
      actions.className = 'study-workspace-actions';
      scene.prepend(actions);
      expandWorkspace(scene, ta ? 'படத்தை ஆராய்க' : 'Explore the diagram', ta);
    }
  }

  window.TriggleOrigami = Object.freeze({conceptLink, appendConcept, lessonNavigation, expandWorkspace, legacyWorkspaces});
})();
