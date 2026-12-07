/* ==================== SYSTEM PANELI ==================== */

const viewsList = [
    'songlist',
    'setlists',
    'queue',
    'socket',
    'sheets',
    'audio',
    'songInfo',
    'text'
];

function loadColumnLayout() {
    return settings.layout;
}

function savePanelLayout() {
	updateSettings(settings => { settings.layout = { ...columnLayout }; }, { apply: false });
}

const columnLayout = loadColumnLayout();
let rightColumnCloseTimer;

function renderAllPanels() {
    for (const viewName of viewsList) {
        refreshPanelContent[viewName]();
    }
}

function updateDoubleViewControlIcons() {
	const controller = document.getElementById('doubleViewController');
	if (!controller) return;

	const isStacked = controller.classList.contains('flex-col');
	const icons = {
		toggleDoubleViewLayoutButton: isStacked ? 'columns-2' : 'rows-2',
		swapDoubleViewOrderButton: isStacked ? 'arrow-up-down' : 'arrow-left-right'
	};

	for (const [buttonId, iconName] of Object.entries(icons)) {
		const button = document.getElementById(buttonId);
		if (!button || button.dataset.icon === iconName) continue;

		button.innerHTML = `<i data-lucide="${iconName}"></i>`;
		button.dataset.icon = iconName;
		if (window.lucide) lucide.createIcons({ nodes: [button] });
	}
}

function toggleDoubleViewLayout() {
	const controller = document.getElementById('doubleViewController');
	if (!controller) return;

	controller.classList.toggle('flex-col');
	updateDoubleViewControlIcons();
}

function toggleDoubleViewOrder() {
	const sheets = document.getElementById('mainContainer-tab-sheets');
	if (sheets) sheets.classList.toggle('order-changed');
}

function toggleLeftColumn() {
    const leftColumn = document.getElementById('leftColumn');
    if (!leftColumn) return;

    if (Boolean(columnLayout['left-closed'])) {
        leftColumn.style.width = `${columnLayout.left}px`;
        leftColumn.classList.remove('closed');
        columnLayout["left-closed"] = false;
        savePanelLayout();
    } else {
        leftColumn.style.width = '0px';
        columnLayout["left-closed"] = true;
        savePanelLayout();
        setTimeout(() => {
            leftColumn.classList.add('closed');
        }, 250);
    }
}

function toggleRightColumn() {
    const rightColumn = document.getElementById('rightColumn');
    if (!rightColumn) return;

    if (Boolean(columnLayout['right-closed'])) {
        rightColumn.style.width = `${columnLayout.right}px`;
        rightColumn.classList.remove('closed');
        columnLayout["right-closed"] = false;
        savePanelLayout();
        setElementDisplay('#mainContainer-tab-socket', true);
        setElementDisplay('#mainContainer-tab-audio', true);
        setElementDisplay('#mainContainer-tab-songInfo', true);
    } else {
        rightColumn.style.width = '0px';
        columnLayout["right-closed"] = true;
        savePanelLayout();
        setTimeout(() => {
            rightColumn.classList.add('closed');
            setElementDisplay('#mainContainer-tab-socket', false);
            setElementDisplay('#mainContainer-tab-audio', false);
            setElementDisplay('#mainContainer-tab-songInfo', false);
        }, 250);
    }
}

function applyInitialColumnLayout() {
    const leftColumn = document.getElementById('leftColumn');
    if (!leftColumn) return;

    if (Boolean(columnLayout['left-closed'])) {
        leftColumn.style.width = '0px';
        leftColumn.classList.add('closed');
    } else {
        leftColumn.style.width = `${columnLayout.left}px`;
        leftColumn.classList.remove('closed');
    }

    const rightColumn = document.getElementById('rightColumn');
    if (!rightColumn) return;

    if (Boolean(columnLayout['right-closed'])) {
        rightColumn.style.width = '0px';
        rightColumn.classList.add('closed');
        setElementDisplay('#mainContainer-tab-socket', false);
        setElementDisplay('#mainContainer-tab-audio', false);
        setElementDisplay('#mainContainer-tab-songInfo', false);
    } else {
        rightColumn.style.width = `${columnLayout.right}px`;
        rightColumn.classList.remove('closed');
        setElementDisplay('#mainContainer-tab-socket', true);
        setElementDisplay('#mainContainer-tab-audio', true);
        setElementDisplay('#mainContainer-tab-songInfo', true);
    }

	updateDoubleViewControlIcons();
}

window.addEventListener('i18nReady', () => {
    applyInitialColumnLayout();
});

function setDoubleViewSettingsVisible(visible) {
	const settings = document.getElementById('doubleViewSettings');
	if (!settings) return;

	settings.classList.toggle('is-visible', visible);
	settings.setAttribute('aria-hidden', String(!visible));
	settings.querySelectorAll('button').forEach((button) => {
		button.disabled = !visible;
		button.setAttribute('aria-hidden', String(!visible));
	});
}

function switchModalTabDoubleView(prefix, btn) {
	const DOUBLE_PANES = ['text', 'sheets'];

	const tabNames = Array.from(btn.closest('.modal-tabs').querySelectorAll('.modal-tab[data-tab]')).map(b => b.dataset.tab);

	btn.closest('.modal-tabs').querySelectorAll('.modal-tab').forEach(function (b) { b.classList.remove('active'); });
	btn.classList.add('active');

	tabNames.forEach(function (t) {
		const el = document.getElementById(prefix + '-tab-' + t);
		if (el) el.classList.toggle('hidden', !DOUBLE_PANES.includes(t));
	});

	setDoubleViewSettingsVisible(true);
}
