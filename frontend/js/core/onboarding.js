let firstAdminSongHintPending = false;
let firstAdminSongHintTarget = null;

function prepareFirstAdminSongHint() {
	firstAdminSongHintPending = true;
	if (Boolean(columnLayout['left-closed'])) toggleLeftColumn();

	const songListTab = document.querySelector('#leftColumn .view-selector-tab[data-tab="songlist"]');
	if (songListTab && !songListTab.classList.contains('active')) {
		switchModalTab('mainContainer', 'songlist', songListTab, true);
	}
}

function positionFirstAdminSongHint() {
	const hint = document.getElementById('firstAdminSongHint');
	const target = firstAdminSongHintTarget;
	if (!hint || !target) return;

	const viewportWidth = window.innerWidth || document.documentElement.clientWidth || 1024;
	const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 768;
	const margin = 16;
	const gap = 12;
	const targetRect = target.getBoundingClientRect();
	const hintRect = hint.getBoundingClientRect();
	const width = hintRect.width || Math.min(320, viewportWidth - margin * 2);
	const height = hintRect.height || 100;
	const maxLeft = Math.max(margin, viewportWidth - width - margin);
	const left = Math.min(Math.max(targetRect.left + targetRect.width / 2 - width / 2, margin), maxLeft);
	const spaceBelow = viewportHeight - targetRect.bottom - margin;
	const top = spaceBelow >= height + gap
		? targetRect.bottom + gap
		: Math.max(margin, targetRect.top - height - gap);

	hint.style.left = `${left}px`;
	hint.style.top = `${Math.min(top, Math.max(margin, viewportHeight - height - margin))}px`;
}

function showFirstAdminSongHintIfPending(addButton) {
	if (!firstAdminSongHintPending || !addButton || addButton.classList.contains('hidden')) return false;
	const hint = document.getElementById('firstAdminSongHint');
	if (!hint) return false;

	firstAdminSongHintPending = false;
	firstAdminSongHintTarget = addButton;
	addButton.classList.add('first-admin-song-target');
	addButton.setAttribute('aria-describedby', 'firstAdminSongHintText');
	hint.classList.remove('hidden');
	positionFirstAdminSongHint();
	window.addEventListener('resize', positionFirstAdminSongHint);
	window.addEventListener('scroll', positionFirstAdminSongHint, true);
	return true;
}

function dismissFirstAdminSongHint() {
	firstAdminSongHintPending = false;
	const hint = document.getElementById('firstAdminSongHint');
	if (hint) {
		hint.classList.add('hidden');
		hint.style.left = '';
		hint.style.top = '';
	}
	if (firstAdminSongHintTarget) {
		firstAdminSongHintTarget.classList.remove('first-admin-song-target');
		firstAdminSongHintTarget.removeAttribute('aria-describedby');
		firstAdminSongHintTarget = null;
	}
	window.removeEventListener('resize', positionFirstAdminSongHint);
	window.removeEventListener('scroll', positionFirstAdminSongHint, true);
}

function startFirstAdminSongHint() {
	prepareFirstAdminSongHint();
}