# Editor Files

**frontend/src/pages/PagePage.tsx** - Main page component that renders the collaborative editor with toolbar, sidebar, and version management

**frontend/src/hooks/useCollaborativeEditor.ts** - Hook that initializes Tiptap editor with Yjs collaboration, WebSocket provider, and all extensions ( yahape hai core logic)

**frontend/src/components/EditorToolbar.tsx** - Toolbar with formatting buttons (bold, italic, headings, lists, tables, mentions)

**frontend/src/components/LinkFloatingMenu.tsx** - Floating menu that appears when text is selected to add/edit/remove links

**frontend/src/components/UserPresence.tsx** - Shows active users currently viewing/editing the document

**frontend/src/components/VersionCompareView.tsx** - Side-by-side view to compare two document versions

**frontend/src/components/MentionList.tsx** - Dropdown list that appears when typing @ to mention users

**frontend/src/components/TableGridSelector.tsx** - Grid selector UI for inserting tables with specific rows/columns

**frontend/src/extensions/CustomCollaborationCursor.ts** - Custom plugin for showing real-time cursors of other users (custom implementation due to bugs in default)

**frontend/src/extensions/MentionSuggestion.tsx** - Suggestion handler for @mentions with user search and filtering

**frontend/src/extensions/ToolbarExtention.tsx** - Slash command (/) extension for quick formatting commands

**frontend/src/utils/mentionTracker.ts** - Utility to track and detect new @mentions for sending notifications

**backend/src/index.ts** - WebSocket server setup for Yjs document synchronization using y-websocket

**workers/updatedocs/src/index.ts** - BullMQ worker that saves document updates to database asynchronously
