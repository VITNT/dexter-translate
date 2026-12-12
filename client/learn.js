import { featuredCslSigns, signDictionary } from './sign-dictionary';
import { signDexTitle } from '../lib/site';

let currentLang = 'asl';
let searchQuery = '';
let selectedCategory = 'all';

window.switchLanguage = function(lang) {
    const newUrl = new URL(window.location);
    if (newUrl.searchParams.get('lang') !== lang) {
        saveFilters();
        newUrl.searchParams.set('lang', lang);
        window.history.pushState({}, '', newUrl);
    }
    showLanguage(lang);
    saveFilters();
};

function showLanguage(lang, category = 'all') {
    currentLang = lang;
    selectedCategory = category;
    const isAsl = lang === 'asl';

    const aslTab = document.getElementById('tab-asl');
    const cslTab = document.getElementById('tab-csl');
    aslTab.classList.toggle('active', isAsl);
    cslTab.classList.toggle('active', !isAsl);
    aslTab.setAttribute('aria-pressed', String(isAsl));
    cslTab.setAttribute('aria-pressed', String(!isAsl));

    const languageCode = isAsl ? 'ASL' : 'CSL';
    document.getElementById('activeLanguageCode').innerText = languageCode;
    document.title = signDexTitle(lang);
    const searchInput = document.getElementById('signSearch');
    if (searchInput) {
        searchInput.placeholder = `Search ${languageCode} signs`;
        searchInput.setAttribute('aria-label', `Search ${languageCode} signs`);
    }

    renderCategoryFilter();
    renderDictionary();
}

function saveFilters() {
    window.history.replaceState({
        ...window.history.state,
        signDexFilters: { query: searchQuery, category: selectedCategory }
    }, '');
}

function renderCategoryFilter() {
    const filter = document.getElementById('categoryFilter');
    if (!filter) return;

    const categories = [...new Set(signDictionary[currentLang].map((entry) => entry.category))]
        .sort((a, b) => a.localeCompare(b));
    filter.innerHTML = [
        '<option value="all">All categories</option>',
        ...categories.map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`)
    ].join('');
    filter.value = selectedCategory;
}

function renderDictionary() {
    const normalizedQuery = normalizeSearchValue(searchQuery);
    const entries = signDictionary[currentLang].filter((entry) => {
        if (selectedCategory !== 'all' && entry.category !== selectedCategory) return false;
        if (!normalizedQuery) return true;
        if (currentLang === 'asl' && /^[a-z]$/.test(normalizedQuery)) {
            return entry.word.toLowerCase() === normalizedQuery;
        }
        const searchableText = [entry.word, entry.translation, entry.category, ...(entry.aliases || [])].join(' ');
        return normalizeSearchValue(searchableText).includes(normalizedQuery);
    });

    const flashcardMode = document.getElementById('flashcardToggle').checked;
    const flashcards = document.getElementById('dictGrid');
    document.getElementById('dictionaryResults').hidden = flashcardMode;
    flashcards.hidden = !flashcardMode;
    flashcards.replaceChildren(...(flashcardMode ? entries.map(createFlashcard) : []));
    renderBrowseResults(flashcardMode ? [] : entries);

    document.getElementById('signReferenceChart').hidden =
        flashcardMode || currentLang !== 'csl' || Boolean(normalizedQuery) || selectedCategory !== 'all';
    updateSearchResultsStatus(entries.length);
}

function renderBrowseResults(entries) {
    const isAsl = currentLang === 'asl';
    const previewGrid = document.getElementById('signPreviewGrid');
    const wordList = document.getElementById('signWordList');
    const previews = [];
    const rows = [];

    for (const entry of entries) {
        const showPreview = isAsl ? entry.category === 'Alphabet' : featuredCslSigns.has(entry.id);
        if (showPreview) {
            previews.push(createSignPreview(entry));
        } else {
            rows.push(createWordRow(entry));
        }
    }

    previewGrid.classList.toggle('dictionary-alphabet', isAsl);
    previewGrid.replaceChildren(...previews);
    wordList.replaceChildren(...rows);
    document.getElementById('signPreviewsHeading').textContent = isAsl ? 'ASL alphabet' : 'Featured signs';
    document.getElementById('signPreviews').hidden = previews.length === 0;
    document.getElementById('signWords').hidden = rows.length === 0;
}

function createSignLink(entry, className) {
    const link = document.createElement('a');
    link.className = `dict-sign-link ${className}`;
    link.href = `/learn/${encodeURIComponent(entry.id)}`;
    link.addEventListener('click', saveFilters);
    return link;
}

function signName(entry, showTranslation = true) {
    const wordLanguage = currentLang === 'csl' ? 'km' : 'en';
    return `
        <span class="dict-word" lang="${wordLanguage}">${escapeHtml(entry.word)}</span>
        ${showTranslation && entry.translation
            ? `<span class="dict-translation">${escapeHtml(entry.translation)}</span>`
            : ''}`;
}

function createSignPreview(entry) {
    const link = createSignLink(entry, 'dict-preview-link');
    link.innerHTML = `
        <article class="dict-card">
            <div class="dict-media"></div>
            <div class="dict-label">${signName(entry, currentLang === 'csl')}</div>
        </article>`;
    loadEntryMedia({ container: link.querySelector('.dict-media'), media: entry.media });
    return link;
}

function createWordRow(entry) {
    const row = document.createElement('li');
    const link = createSignLink(entry, 'dict-word-link');
    link.innerHTML = `<span class="dict-word-name">${signName(entry)}</span>`;
    row.appendChild(link);
    return row;
}

function createFlashcard(entry) {
    const card = document.createElement('article');
    const label = `${entry.word}${entry.translation ? ` — ${entry.translation}` : ''}`;
    card.className = 'dict-card';
    card.tabIndex = 0;
    card.setAttribute('aria-label', label);
    card.addEventListener('click', () => flipCard(card));
    card.addEventListener('keydown', (event) => {
        if (!['Enter', ' '].includes(event.key)) return;
        event.preventDefault();
        flipCard(card);
    });

    const stepCount = entry.media.filter((item) => item.type === 'image').length;
    const typeLabel = entry.media.some((item) => item.type === 'video')
        ? 'Word'
        : stepCount > 1
            ? `${stepCount} steps`
            : entry.category;
    const wordLanguage = currentLang === 'csl' ? 'km' : 'en';
    card.innerHTML = `
        <div class="dict-card-inner">
            <div class="dict-card-front">
                <span class="flashcard-text" lang="${wordLanguage}">${escapeHtml(entry.word)}</span>
                ${entry.translation ? `<span class="flashcard-hint">${escapeHtml(entry.translation)}</span>` : ''}
            </div>
            <div class="dict-card-back">
                <div class="dict-media"></div>
                <div class="dict-label">
                    ${signName(entry)}
                    <span class="dict-media-badge">${escapeHtml(typeLabel)}</span>
                </div>
            </div>
        </div>`;
    loadEntryMedia({ container: card.querySelector('.dict-media'), media: entry.media, label, flashcard: true });
    return card;
}

function flipCard(card) {
    const wasFlipped = card.classList.contains('flipped');
    document.querySelectorAll('.dict-card.flipped').forEach((item) => item.classList.remove('flipped'));
    if (!wasFlipped) card.classList.add('flipped');
}

function loadEntryMedia({ container, media, label, flashcard = false }) {
    const videos = media.filter((item) => item.type === 'video');
    const images = media.filter((item) => item.type === 'image');
    const previews = flashcard ? [...videos, ...images] : [...images, ...videos];
    const frame = document.createElement('div');
    frame.className = 'dict-media-frame loading';
    container.appendChild(frame);

    function loadPreview(index) {
        const item = previews[index];
        if (!item) {
            frame.classList.remove('loading');
            frame.textContent = 'Preview unavailable';
            return;
        }

        frame.classList.add('loading');
        const markLoaded = () => frame.classList.remove('loading');
        let element;

        if (item.type === 'video') {
            element = document.createElement('video');
            element.width = item.width;
            element.height = item.height;
            element.autoplay = flashcard || !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            element.loop = flashcard;
            element.muted = true;
            element.playsInline = true;
            element.preload = flashcard ? 'metadata' : 'auto';
            if (label) {
                element.setAttribute('aria-label', `${label} sign demonstration`);
            } else {
                element.setAttribute('aria-hidden', 'true');
            }
            element.addEventListener('loadeddata', markLoaded, { once: true });
        } else {
            element = document.createElement('img');
            element.alt = label ? `${label} sign reference` : '';
            element.loading = 'lazy';
            element.addEventListener('load', markLoaded, { once: true });
        }

        element.addEventListener('error', () => loadPreview(index + 1), { once: true });
        frame.replaceChildren(element);
        element.src = item.src;
    }

    loadPreview(0);
}

function normalizeSearchValue(value) {
    return String(value).normalize('NFKC').trim().toLocaleLowerCase();
}

function escapeHtml(value) {
    return String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

function updateSearchResultsStatus(resultCount) {
    const status = document.getElementById('searchResultsStatus');
    const emptyState = document.getElementById('dictionaryEmptyState');

    const languageCode = currentLang.toUpperCase();
    const trimmedQuery = searchQuery.trim();
    const filterSuffix = selectedCategory === 'all' ? '' : ` in ${selectedCategory}`;
    status.textContent = trimmedQuery
        ? `${resultCount} ${resultCount === 1 ? 'sign' : 'signs'} found for “${trimmedQuery}”${filterSuffix}.`
        : `${resultCount} ${languageCode} ${resultCount === 1 ? 'sign' : 'signs'}${filterSuffix}.`;
    emptyState.hidden = resultCount !== 0;
}

function initializeLearnPage() {
    document.getElementById('flashcardToggle')?.addEventListener('change', renderDictionary);
    document.getElementById('tab-asl')?.addEventListener('click', () => window.switchLanguage('asl'));
    document.getElementById('tab-csl')?.addEventListener('click', () => window.switchLanguage('csl'));
    const categoryFilter = document.getElementById('categoryFilter');
    categoryFilter?.addEventListener('change', (event) => {
        selectedCategory = event.currentTarget.value;
        renderDictionary();
    });
    const searchInput = document.getElementById('signSearch');
    searchInput?.addEventListener('input', (event) => {
        searchQuery = event.currentTarget.value;
        renderDictionary();
    });
    searchInput?.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape' || !event.currentTarget.value) return;
        event.currentTarget.value = '';
        searchQuery = '';
        renderDictionary();
    });

    const showLanguageFromUrl = () => {
        const params = new URLSearchParams(window.location.search);
        const requestedLang = params.get('lang');
        const filters = window.history.state?.signDexFilters;
        searchQuery = filters?.query ?? params.get('q') ?? '';
        if (searchInput) searchInput.value = searchQuery;
        showLanguage(requestedLang === 'csl' ? 'csl' : 'asl', filters?.category);
    };
    window.addEventListener('popstate', showLanguageFromUrl);
    showLanguageFromUrl();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeLearnPage, { once: true });
} else {
    initializeLearnPage();
}
