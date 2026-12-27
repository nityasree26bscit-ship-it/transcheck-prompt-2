import { CheckCircle2, FileCheck2, Plus } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { CreateCustomSheet } from './components/CreateCustomSheet';
import { StartChecklistSheet } from './components/StartChecklistSheet';
import { BrowseScreen } from './screens/BrowseScreen';
import { ChecklistDetailScreen } from './screens/ChecklistDetailScreen';
import { GuideScreen } from './screens/GuideScreen';
import { HomeScreen } from './screens/HomeScreen';
import { MyDocsScreen } from './screens/MyDocsScreen';
import { WelcomeScreen } from './screens/WelcomeScreen';
import type { CategoryId, ChecklistTemplate, NavTab, TextScale, UserChecklist } from './types';
import {
  createChecklistFromTemplate,
  createCustomChecklist,
  getChecklistStats,
} from './utils/checklist';
import {
  loadChecklists,
  loadHasSeenWelcome,
  loadTextScale,
  saveChecklists,
  saveHasSeenWelcome,
  saveTextScale,
} from './utils/storage';

export function App() {
  const [showWelcome, setShowWelcome] = useState<boolean>(() => !loadHasSeenWelcome());
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [browseCategory, setBrowseCategory] = useState<CategoryId>('all');
  const [autoFocusSearch, setAutoFocusSearch] = useState(false);

  const [checklists, setChecklists] = useState<UserChecklist[]>(() => loadChecklists());
  const [selectedChecklistId, setSelectedChecklistId] = useState<string | null>(null);

  const [templateToStart, setTemplateToStart] = useState<ChecklistTemplate | null>(null);
  const [showCreateCustom, setShowCreateCustom] = useState(false);

  const [textScale, setTextScale] = useState<TextScale>(() => loadTextScale());
  const [scrolled, setScrolled] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    saveChecklists(checklists);
  }, [checklists]);

  useEffect(() => {
    document.documentElement.setAttribute('data-text-scale', textScale);
    saveTextScale(textScale);
  }, [textScale]);

  const notify = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2400);
  }, []);

  const selectedChecklist = selectedChecklistId
    ? checklists.find((c) => c.id === selectedChecklistId) ?? null
    : null;

  const activeDocsCount = checklists.filter((c) => !getChecklistStats(c).isCompleted).length;

  const handleSelectTab = (tab: NavTab) => {
    setSelectedChecklistId(null);
    setActiveTab(tab);
    setScrolled(false);
    scrollRef.current?.scrollTo({ top: 0 });
  };

  const handleExploreCategory = (category: CategoryId) => {
    setBrowseCategory(category);
    setAutoFocusSearch(false);
    setSelectedChecklistId(null);
    setActiveTab('browse');
    scrollRef.current?.scrollTo({ top: 0 });
  };

  const handleOpenSearch = () => {
    setBrowseCategory('all');
    setAutoFocusSearch(true);
    setSelectedChecklistId(null);
    setActiveTab('browse');
  };

  const handleStartFromTemplate = (
    template: ChecklistTemplate,
    options: { sourceLang: string; targetLang: string; authority: string }
  ) => {
    const newDoc = createChecklistFromTemplate(template, options);
    setChecklists((prev) => [newDoc, ...prev]);
    setTemplateToStart(null);
    setSelectedChecklistId(newDoc.id);
    notify(`Started ${template.title}`);
  };

  const handleCreateCustom = (input: {
    title: string;
    category: Exclude<CategoryId, 'all'>;
    sourceLang: string;
    targetLang: string;
    authority: string;
    starterItems?: string[];
  }) => {
    const newDoc = createCustomChecklist(input);
    setChecklists((prev) => [newDoc, ...prev]);
    setSelectedChecklistId(newDoc.id);
    notify(`Created ${newDoc.title}`);
  };

  const handleUpdateChecklist = (updated: UserChecklist) => {
    setChecklists((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
  };

  const handleGetStarted = () => {
    saveHasSeenWelcome(true);
    setShowWelcome(false);
    setActiveTab('home');
    setScrolled(false);
  };

  const handleOpenWelcome = () => {
    setSelectedChecklistId(null);
    setShowWelcome(true);
  };

  const handleDeleteChecklist = (id: string) => {
    setChecklists((prev) => prev.filter((c) => c.id !== id));
    setSelectedChecklistId(null);
    notify('Checklist deleted');
  };

  return (
    <div className="app-outer">
      <div className="app-frame">
        {showWelcome ? (
          <WelcomeScreen onGetStarted={handleGetStarted} />
        ) : selectedChecklist ? (
          <ChecklistDetailScreen
            checklist={selectedChecklist}
            onBack={() => setSelectedChecklistId(null)}
            onUpdate={handleUpdateChecklist}
            onDelete={handleDeleteChecklist}
            onNotify={notify}
          />
        ) : (
          <>
            <header className={`top-bar ${scrolled ? 'scrolled' : ''} no-print`}>
              <div className="brand-lockup">
                <div className="brand-mark" aria-hidden="true">
                  <FileCheck2 size={19} strokeWidth={2.2} />
                </div>
                <div>
                  <div className="brand-title">Transcheck</div>
                  <div className="brand-sub">Document Translation Checklists</div>
                </div>
              </div>

              <button
                type="button"
                className="icon-btn"
                onClick={() => setShowCreateCustom(true)}
                aria-label="Create custom checklist"
                title="Create custom checklist"
              >
                <Plus size={19} />
              </button>
            </header>

            <main
              ref={scrollRef}
              className="app-scroll"
              onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 8)}
            >
              {activeTab === 'home' && (
                <HomeScreen
                  checklists={checklists}
                  onOpenChecklist={(id) => setSelectedChecklistId(id)}
                  onSelectTemplate={(t) => setTemplateToStart(t)}
                  onExploreCategory={handleExploreCategory}
                  onOpenSearch={handleOpenSearch}
                  onCreateCustom={() => setShowCreateCustom(true)}
                  onGoMyDocs={() => handleSelectTab('mydocs')}
                />
              )}

              {activeTab === 'browse' && (
                <BrowseScreen
                  initialCategory={browseCategory}
                  autoFocusSearch={autoFocusSearch}
                  onClearAutoFocus={() => setAutoFocusSearch(false)}
                  onSelectTemplate={(t) => setTemplateToStart(t)}
                />
              )}

              {activeTab === 'mydocs' && (
                <MyDocsScreen
                  checklists={checklists}
                  onOpenChecklist={(id) => setSelectedChecklistId(id)}
                  onCreateCustom={() => setShowCreateCustom(true)}
                  onBrowseTemplates={() => handleExploreCategory('all')}
                />
              )}

              {activeTab === 'guide' && (
                <GuideScreen
                  textScale={textScale}
                  onChangeTextScale={setTextScale}
                  onShowWelcome={handleOpenWelcome}
                />
              )}
            </main>

            <BottomNav
              activeTab={activeTab}
              activeDocsCount={activeDocsCount}
              onSelect={handleSelectTab}
            />
          </>
        )}

        <StartChecklistSheet
          template={templateToStart}
          onClose={() => setTemplateToStart(null)}
          onStart={handleStartFromTemplate}
        />

        <CreateCustomSheet
          open={showCreateCustom}
          onClose={() => setShowCreateCustom(false)}
          onCreate={handleCreateCustom}
        />

        {toast && (
          <div className="toast" role="status" aria-live="polite">
            <CheckCircle2 size={15} color="#34D399" />
            <span>{toast}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
