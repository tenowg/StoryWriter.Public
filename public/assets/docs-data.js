// Structured topic tree for the StoryWriter documentation & guide.
// Each node supports:
// - id: unique slug used in URL hashes (#id)
// - title: display label in the tree and article header
// - kicker: optional monospace eyebrow above the article title
// - tag: optional category badge
// - summary: short lead paragraph shown under the title
// - body: array of content blocks ({ type: "p" | "h2" | "ul" | "callout", ... })
// - children: optional array of nested subtopic nodes

window.STORYWRITER_DOCS = [
  {
    id: "getting-started",
    title: "Getting Started",
    kicker: "Introduction",
    tag: "Overview",
    summary:
      "StoryWriter is an AI-assisted, user-directed story engine where your World Bible, characters, maps, and plot milestones stay synchronized across every branching timeline.",
    body: [
      {
        type: "p",
        text: "Instead of treating storytelling like a single disposable chat turn, StoryWriter separates scene planning, literary prose, and continuity tracking. You stay in the director's chair—approving beats before prose is written and branching timelines whenever you want to explore another path.",
      },
      {
        type: "h2",
        text: "Core Workspace Pillars",
      },
      {
        type: "ul",
        items: [
          "Chapter Workflow: Steer scenes with beat sheets, stream prose into a clean reader, and lock immutable state snapshots after each chapter.",
          "World Bible & Lorebook: Maintain structured entries for locations, factions, items, rules, and history with public facts and hidden secrets.",
          "Characters & Dialogue: Build cast members with GUI presets or an AI Co-Builder, then rehearse or canonize conversations in Character Chat.",
          "Interactive Maps: Ground scenes in real geography using custom uploads or Azgaar and Watabou imports with calibrated travel distances.",
        ],
      },
      {
        type: "callout",
        variant: "amber",
        title: "Public Preview",
        text: "StoryWriter is currently in Public Preview. If you spot rough edges or have workflow ideas, check the Public Issues page or join the tester Discord.",
      },
    ],
    children: [
      {
        id: "getting-started/quick-tour",
        title: "Workspace Quick Tour",
        kicker: "Getting Started • Quick Tour",
        tag: "Workflow",
        summary:
          "How a project is organized from your first world setup through your first multi-chapter branch.",
        body: [
          {
            type: "p",
            text: "Every StoryWriter project pairs a persistent World Bible and cast roster with a branching chapter tree. World-level assets (lore entries, character profiles, maps, and milestones) are shared across branches, while chapter state snapshots track what has happened on each specific timeline.",
          },
          {
            type: "h2",
            text: "Recommended First Steps",
          },
          {
            type: "ul",
            items: [
              "Create or import a few core Lorebook entries for your setting's rules and key locations.",
              "Add your Main and Supporting characters using the Hybrid Character Builder.",
              "Optionally upload or import a world map and place pins for your starting region.",
              "Open the Chapter Studio, enter a short steering directive, and review your first beat sheet.",
            ],
          },
        ],
      },
      {
        id: "getting-started/project-structure",
        title: "Projects, Stories & Branches",
        kicker: "Getting Started • Architecture",
        tag: "Concepts",
        summary:
          "Understand how World Bibles, individual stories, and branching chapter nodes relate to one another.",
        body: [
          {
            type: "p",
            text: "A Project is your top-level universe container. Inside a project, you can run one or more stories that draw from the same cast, lorebook, and maps.",
          },
          {
            type: "p",
            text: "Within a story, chapters form a tree rather than a rigid linear list. Branching from any completed chapter creates a new timeline path without altering or overwriting the original branch.",
          },
        ],
      },
      {
        id: "getting-started/project-overview",
        title: "Project Overview & Style Settings",
        kicker: "Getting Started • Creative Direction",
        tag: "High Impact",
        summary:
          "Project Overview settings are the single strongest lever over how your stories read and unfold—shaping voice, pacing, and narrative direction even more than your selected rating or AI model.",
        body: [
          {
            type: "p",
            text: "It is easy to treat Project Overview fields as optional metadata, but in StoryWriter they act as the persistent creative brief for the entire project. Every beat sheet, chapter draft, and character interaction inherits these settings—meaning a well-crafted Project Overview shapes every story generated from your world.",
          },
          {
            type: "callout",
            variant: "amber",
            title: "Bigger Impact Than Rating or Model",
            text: "Your Content Rating sets content boundaries and your AI Model affects reasoning depth, but Genre/Tone and the Prose Style Guide have a far greater effect on how chapters actually read and feel. Dialing in those two settings will transform your output across any model.",
          },
          {
            type: "h2",
            text: "How Genre & Tone Shape Direction",
          },
          {
            type: "p",
            text: "Genre and Tone tell the engine what kind of story you are directing before a single beat is planned. Given the exact same characters and steering directive, a grim political thriller and a lighthearted adventure will interpret stakes, conflict, and character reactions completely differently.",
          },
          {
            type: "ul",
            items: [
              "Narrative Stakes: Determines whether scenes lean toward tension, mystery, intimacy, humor, or high-stakes action.",
              "Beat Interpretation: Guides how the beat-sheet planner resolves open-ended directives and what complications it introduces.",
              "Dialogue & Subtext: Shapes how characters speak to one another—wry and guarded, earnest and warm, or formal and ceremonial.",
            ],
          },
          {
            type: "h2",
            text: "How the Prose Style Guide Shapes Output",
          },
          {
            type: "p",
            text: "The Prose Style Guide directly governs the voice on the page. Without it, models fall back to a neutral, generic default; with a clear style guide, every chapter locks into your intended literary craft.",
          },
          {
            type: "ul",
            items: [
              "Sentence Rhythm & Voice: Specify crisp, spare sentences, lush atmospheric description, or punchy pulp pacing.",
              "POV & Tense Discipline: Anchor deep third-person limited, close first-person, or omniscient narration consistently across chapters.",
              "Sensory & Scene Focus: Steer the balance between internal monologue, dialogue, action choreography, and world-building detail.",
              "Show vs. Tell Guardrails: Call out habits to avoid (such as over-explaining emotions or summarizing scenes) so prose stays grounded.",
            ],
          },
          {
            type: "callout",
            variant: "sky",
            title: "Practical Tip",
            text: "If chapters feel too generic or drift away from the voice you want, refine your Genre/Tone and Prose Style Guide before switching models—even a few concrete sentences of style direction produce an immediate, project-wide shift.",
          },
        ],
      },
      {
        id: "getting-started/starting-a-story",
        title: "Starting a Story from a Project",
        kicker: "Getting Started • Story Setup",
        tag: "Story Setup",
        summary:
          "When you start a new story inside a project, three optional story-level settings let you steer its arc, prose emphasis, and content focus without changing your wider project.",
        body: [
          {
            type: "p",
            text: "Each story in a project automatically inherits your World Bible, cast roster, maps, and Project Overview settings. When creating a new story, three optional fields give you fine-grained control over that specific narrative:",
          },
          {
            type: "h2",
            text: "Three Key Optional Settings",
          },
          {
            type: "ul",
            items: [
              "Story Synopsis / Arc (Optional): Outline the story's central premise, inciting incident, or intended arc. This keeps beat-sheet planning aligned with where this particular story is heading while leaving your shared project canon untouched.",
              "Style Guide Emphasis / Override (Optional): Highlight which parts of your project's Prose Style Guide to lean into—or override the project style for this story (for example, switching a side story to first-person POV, brisker pacing, or a tighter noir voice).",
              "Additional Content Guidance (Optional): Add story-specific thematic focus, tone guardrails, or content notes on top of the project's baseline rating and world rules.",
            ],
          },
          {
            type: "callout",
            variant: "amber",
            title: "Project Defaults vs. Story Overrides",
            text: "Leave any of these three fields blank to follow your Project Overview defaults as-is, or fill them in whenever a story needs its own arc, voice adjustment, or content focus.",
          },
        ],
      },
    ],
  },
  {
    id: "chapter-workflow",
    title: "Chapter Workflow",
    kicker: "Core Loop",
    tag: "Directing",
    summary:
      "Plan scenes at a high level with editable beat sheets, stream prose into a distraction-free reader, and preserve continuity with immutable snapshots.",
    body: [
      {
        type: "p",
        text: "StoryWriter's three-stage chapter loop—Steer & Plan, Write & Read, Track & Remember—prevents drift over long multi-chapter narratives.",
      },
      {
        type: "callout",
        variant: "sky",
        title: "Director-First Design",
        text: "Because you review and edit the beat sheet before prose generation begins, you catch pacing or canon issues before a single paragraph is drafted.",
      },
    ],
    children: [
      {
        id: "chapter-workflow/beat-sheets",
        title: "Beat Sheets & Steering",
        kicker: "Chapter Workflow • Step 01",
        tag: "Planning",
        summary:
          "Turn a brief directive into a structured scene outline grounded in active characters, matched lore, and current map location.",
        body: [
          {
            type: "p",
            text: "To start a chapter, enter a short steering directive—or pick one of the suggested openings. StoryWriter inspects your active cast, keyword-matched Lorebook entries, pinned world rules, and current map coordinates to propose an editable beat sheet.",
          },
          {
            type: "h2",
            text: "Editing Beats",
          },
          {
            type: "ul",
            items: [
              "Reorder, rewrite, or delete individual scene beats before prose is generated.",
              "Adjust which characters are present in the scene or update their immediate goal.",
              "Lock in tonal or POV notes so the prose stage follows your exact intent.",
            ],
          },
        ],
      },
      {
        id: "chapter-workflow/prose-reader",
        title: "Streamed Prose & Editing",
        kicker: "Chapter Workflow • Step 02",
        tag: "Writing",
        summary:
          "Read chapters in a clean single-chapter reader with direct inline editing and effortless timeline navigation.",
        body: [
          {
            type: "p",
            text: "Once you approve the beat sheet, StoryWriter streams literary prose directly into the chapter reader. You can edit any paragraph inline, refine dialogue, or regenerate from the beat sheet if you want a different take.",
          },
          {
            type: "p",
            text: "Navigation controls let you step backward and forward through chapters or switch between sibling branches at any fork point.",
          },
        ],
      },
      {
        id: "chapter-workflow/state-snapshots",
        title: "Immutable State Snapshots",
        kicker: "Chapter Workflow • Step 03",
        tag: "Continuity",
        summary:
          "Every completed chapter records character locations, attire, relationships, secrets, and milestone progress.",
        body: [
          {
            type: "p",
            text: "After a chapter finishes, StoryWriter captures an immutable state snapshot attached to that chapter node. Because snapshots are tied to the node rather than a single global mutable state, rewinding or branching never corrupts earlier chapters.",
          },
          {
            type: "ul",
            items: [
              "Character physical state: current location, attire, and inventory notes.",
              "Relationship shifts and newly revealed or still-hidden secrets.",
              "Chapter summary and milestone completion status.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "worldbuilding",
    title: "World Bible & Lorebook",
    kicker: "Canon Management",
    tag: "Worldbuilding",
    summary:
      "Organize Locations, Factions, Items, Rules, and History with public facts, hidden secret notes, and automatic keyword triggers.",
    body: [
      {
        type: "p",
        text: "Your World Bible is the single source of truth for your setting. Entries are categorized so both you and the story engine know how to treat each piece of canon.",
      },
    ],
    children: [
      {
        id: "worldbuilding/categories",
        title: "Entry Categories & Structure",
        kicker: "World Bible • Organization",
        tag: "Lorebook",
        summary:
          "Keep setting details tidy across Locations, Factions, Items, Rules, and History.",
        body: [
          {
            type: "p",
            text: "Each Lorebook entry supports a structured summary, detailed notes, and category-specific context so large worlds remain browsable as they grow.",
          },
          {
            type: "ul",
            items: [
              "Locations: Cities, regions, landmarks, and interior spaces—optionally linked to pins on your Interactive World Map.",
              "Factions: Organizations, guilds, courts, and alliances with shared goals and rivalries.",
              "Items: Artifacts, relics, technology, and key possessions.",
              "Rules: Magic systems, physics constraints, social laws, and tone guidelines.",
              "History: Past events, timelines, and foundational myths.",
            ],
          },
        ],
      },
      {
        id: "worldbuilding/triggers-and-secrets",
        title: "Keyword Triggers, Pins & Secrets",
        kicker: "World Bible • Context Injection",
        tag: "Lorebook",
        summary:
          "Control exactly when lore surfaces in scene planning and keep spoiler secrets separated from public knowledge.",
        body: [
          {
            type: "p",
            text: "You don't have to paste your entire wiki into every prompt. Keyword triggers automatically pull relevant Lorebook entries into beat-sheet planning whenever a term appears in your directive or recent scene context.",
          },
          {
            type: "h2",
            text: "Public Facts vs. Secret Notes",
          },
          {
            type: "p",
            text: "Every entry separates public facts (what characters or players can openly know) from secret notes (hidden truths reserved for the author/director and spoiler-aware planning).",
          },
          {
            type: "callout",
            variant: "amber",
            title: "Pinned Rules",
            text: "Mark foundational world rules as Pinned so they are always active during chapter planning, regardless of whether a keyword appears in the scene.",
          },
        ],
      },
    ],
  },
  {
    id: "characters-and-dialogue",
    title: "Characters & Dialogue",
    kicker: "Cast & Voice",
    tag: "Characters",
    summary:
      "Build deep characters with GUI presets or an AI Co-Builder, then rehearse or canonize conversations in Character Chat.",
    body: [
      {
        type: "p",
        text: "Characters in StoryWriter are living participants with distinct voices, relationship graphs, and per-story roles.",
      },
    ],
    children: [
      {
        id: "characters-and-dialogue/hybrid-builder",
        title: "Hybrid Character Builder",
        kicker: "Characters • Creation",
        tag: "Builder",
        summary:
          "Combine zero-AI GUI presets and relationship links with an optional interactive AI Co-Builder.",
        body: [
          {
            type: "p",
            text: "Start fast with structured GUI presets for traits, motivations, speech patterns, and background—or collaborate with the AI Co-Builder to brainstorm flaws, arcs, and relationships.",
          },
          {
            type: "ul",
            items: [
              "Portraits: Upload custom character artwork or generate portraits directly in the studio.",
              "Relationship Links: Define how cast members view each other (allies, rivals, secrets kept).",
              "Per-Story Roles: Assign Main, Supporting, or NPC roles so the engine weights screen time and detail appropriately.",
            ],
          },
        ],
      },
      {
        id: "characters-and-dialogue/custom-characters",
        title: "Adding Custom Characters",
        kicker: "Characters • Custom Cast",
        tag: "Cast",
        summary:
          "Bring your own original or pre-written characters into a project with full manual control over their traits, voice, portraits, and story roles.",
        body: [
          {
            type: "p",
            text: "You never have to rely on AI-generated characters—you can add custom characters directly to your project roster and define every detail yourself.",
          },
          {
            type: "ul",
            items: [
              "Identity & Voice: Enter their name, background, personality traits, motivations, speech cadence, and any hidden secrets.",
              "Custom Portraits: Upload your own character artwork so they appear consistently across your cast list and chapter workspace.",
              "Relationships: Link your custom character to existing cast members, factions, or Lorebook locations.",
              "Per-Story Activation: Once added to the project, assign them as Main, Supporting, or NPC in any story—or leave them out of stories where they don't appear.",
            ],
          },
        ],
      },
      {
        id: "characters-and-dialogue/character-chat",
        title: "Character Chat & Inner Voice",
        kicker: "Characters • Dialogue",
        tag: "Chat",
        summary:
          "Test voices in Sandbox mode, hold timeline-anchored Canon chats, and distill Inner Voice instincts between chapters.",
        body: [
          {
            type: "p",
            text: "Character Chat gives you two distinct modes for exploring a character's perspective:",
          },
          {
            type: "ul",
            items: [
              "Sandbox Mode: Experiment freely with voice, tone, or hypothetical scenarios without affecting story continuity.",
              "Canon Mode: Anchor the conversation to a specific chapter node so the character only knows what has happened up to that point—and optionally commit memorable exchanges to canon.",
            ],
          },
          {
            type: "h2",
            text: "Inner Voice Distillation",
          },
          {
            type: "p",
            text: "Between chapters, you can distill a character's Inner Voice instincts from a chat session to subtly steer their priorities and emotional state in the upcoming scene.",
          },
        ],
      },
    ],
  },
  {
    id: "interactive-maps",
    title: "Interactive World Maps",
    kicker: "Geography & Scale",
    tag: "Maps",
    summary:
      "Upload custom maps or import Azgaar and Watabou exports, place pins, draw regions and routes, and ground scenes in real travel distances.",
    body: [
      {
        type: "p",
        text: "Geography shapes pacing. StoryWriter's map studio connects your visual maps directly to your World Bible and chapter continuity.",
      },
    ],
    children: [
      {
        id: "interactive-maps/imports-and-layers",
        title: "Map Imports & Annotations",
        kicker: "Interactive Maps • Setup",
        tag: "Geography",
        summary:
          "Bring in custom illustrations or structured exports from Azgaar Fantasy Map Generator and Watabou city & dwelling generators.",
        body: [
          {
            type: "ul",
            items: [
              "Custom Images: Upload high-resolution PNG, JPG, or SVG maps of worlds, regions, or floorplans.",
              "Azgaar & Watabou Imports: Import generated maps and preserve structured geographic context.",
              "Pins, Regions & Routes: Drop location pins linked to Lorebook entries, trace faction territories, and chart roads or sea lanes.",
            ],
          },
        ],
      },
      {
        id: "interactive-maps/scale-and-travel",
        title: "Scale Calibration & Travel Grounding",
        kicker: "Interactive Maps • Continuity",
        tag: "Geography",
        summary:
          "Calibrate real-world distances on your map so travel times and scene locations stay physically consistent.",
        body: [
          {
            type: "p",
            text: "Set a reference scale bar on any map so StoryWriter can calculate distances between pins and along drawn routes. When characters travel between chapters, beat-sheet planning respects how far apart locations actually are.",
          },
        ],
      },
    ],
  },
  {
    id: "pacing-and-modes",
    title: "Pacing & Player Mode",
    kicker: "Narrative Control",
    tag: "Pacing",
    summary:
      "Guide long-form arcs with reusable Story Milestones or experience your world in spoiler-shielded Player Mode.",
    body: [
      {
        type: "p",
        text: "Whether you are outlining a structured novel or playing through a living world, StoryWriter gives you tools to balance freedom with forward momentum.",
      },
    ],
    children: [
      {
        id: "pacing-and-modes/milestones",
        title: "Story Milestones & Location Gates",
        kicker: "Pacing • Plot Structure",
        tag: "Milestones",
        summary:
          "Author reusable plot milestones with optional location gates to keep multi-chapter arcs on track.",
        body: [
          {
            type: "p",
            text: "Milestones represent key narrative beats or objectives in a story arc. You can attach optional location gates so a milestone only triggers when characters arrive at the right place on your map.",
          },
        ],
      },
      {
        id: "pacing-and-modes/player-mode",
        title: "Player Mode",
        kicker: "Pacing • Interactive Fiction",
        tag: "Player Mode",
        summary:
          "Play through a world with spoilers shielded and click-to-edit next-chapter suggestions.",
        body: [
          {
            type: "p",
            text: "Player Mode hides author-only secret notes and behind-the-scenes milestone spoilers while presenting click-to-edit next-chapter suggestions that keep the story moving effortlessly.",
          },
        ],
      },
    ],
  },
  {
    id: "craft-and-portability",
    title: "Freshness & Portability",
    kicker: "Craft & Backups",
    tag: "Utilities",
    summary:
      "Keep prose crisp with repetition detection and custom banlists, and export or back up your entire project anytime.",
    body: [
      {
        type: "p",
        text: "Long-form AI-assisted writing needs strong editorial guardrails and zero lock-in.",
      },
    ],
    children: [
      {
        id: "craft-and-portability/freshness",
        title: "Repetition Detection & Banlists",
        kicker: "Craft • Prose Quality",
        tag: "Freshness",
        summary:
          "Spot overused phrases across chapters and enforce custom word or cliché banlists.",
        body: [
          {
            type: "p",
            text: "StoryWriter's freshness tools scan your chapters for repeated phrasing and tics, while custom banlists let you steer the prose away from words or tropes that don't fit your voice.",
          },
        ],
      },
      {
        id: "craft-and-portability/export-backup",
        title: "Exports & Portable .zip Backups",
        kicker: "Portability • Ownership",
        tag: "Export",
        summary:
          "Export any story branch to Markdown or Plain Text, or back up and restore full projects as .zip archives.",
        body: [
          {
            type: "ul",
            items: [
              "Branch Exports: Export a clean Markdown or Plain Text manuscript for any timeline branch.",
              "Full Project Archives: Download a portable .zip backup containing your World Bible, characters, maps, and all chapter branches, and restore it anytime.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "world-api-and-mcp",
    title: "World API & MCP Access",
    kicker: "Integrations & AI Agents",
    tag: "API & MCP",
    summary:
      "Connect external AI agents, game engines, and scripts to your project's World Bible, Characters, and Maps via the scoped REST API (/api/v1/world/*) or Remote MCP endpoint (/mcp).",
    body: [
      {
        type: "p",
        text: "StoryWriter lets you expose an author-owned or forked draft project's World Bible, character roster, and calibrated maps to external tools without ever exposing your story chapter prose.",
      },
      {
        type: "h2",
        text: "Security & Scope Boundaries",
      },
      {
        type: "ul",
        items: [
          "Scoped Keys (Read, Write, AiTokens): Issue up to 10 named API keys per editable project so read-only game consumers, world-editing agents, and StoryToken-spending AI helpers stay cleanly isolated.",
          "StoryToken Master Kill-Switch & Caps: External AI endpoints are disabled by default via a project-level API StoryToken (ST) Master Kill-Switch, backed by configurable daily and monthly per-project limits.",
          "Excludes Story Prose: Story and chapter prose nodes are never exposed through the World API or MCP.",
          "Author-Owned & Forked Drafts Only: Published Public Releases cannot issue API keys. Fork a public world into your own draft first to customize it and connect external tools.",
        ],
      },
    ],
    children: [
      {
        id: "world-api-and-mcp/api-keys",
        title: "API Keys & ST Guardrails",
        kicker: "World API & MCP • Authentication",
        tag: "Security",
        summary:
          "Issue project-scoped swp_... keys, configure StoryToken spend limits, and revoke access anytime.",
        body: [
          {
            type: "p",
            text: "Each editable or forked project has its own World API & MCP Access panel where you control who can read, edit, or spend StoryTokens through external tools.",
          },
          {
            type: "h2",
            text: "Creating a Project API Key",
          },
          {
            type: "ul",
            items: [
              "Open your editable or forked project in StoryWriter (/projects/{ProjectId}) and scroll to World API & MCP Access.",
              "Configure the API StoryToken (ST) Master Kill-Switch and Daily / Monthly ST Limits (defaults: 50 daily / 500 monthly; includes a two-step Reset Usage control).",
              "Under Create New API Key, enter a name, choose scopes (Read is always included; optionally check Write and/or AI Tokens (ST)), and click Create API Key.",
              "Copy the generated swp_ro_..., swp_rw_..., or swp_ai_... token immediately—only its SHA-256 hash is stored, so it is shown once.",
              "Use Revoke on individual keys or Revoke All Keys to disable access immediately.",
            ],
          },
          {
            type: "callout",
            variant: "amber",
            title: "Keep Keys Out of Repositories",
            text: "Never commit swp_... keys into git repositories or public configs. Pass them via your AI client's secret/env settings or local user config.",
          },
        ],
      },
      {
        id: "world-api-and-mcp/remote-mcp",
        title: "Remote MCP Setup (/mcp)",
        kicker: "World API & MCP • AI Agents",
        tag: "MCP",
        summary:
          "Connect Antigravity, Cursor, Claude Code, VS Code, or any Streamable HTTP MCP client directly to StoryWriter with zero local downloads.",
        body: [
          {
            type: "p",
            text: "StoryWriter hosts a stateless Streamable HTTP MCP server at /mcp. Modern AI coding and writing agents can connect directly over HTTPS using your project's swp_... Bearer token—no local binary or runtime required.",
          },
          {
            type: "code",
            label: "MCP Client Config (Streamable HTTP)",
            code: JSON.stringify(
              {
                mcpServers: {
                  "storywriter-world": {
                    serverUrl: "https://your-storywriter-host/mcp",
                    headers: {
                      Authorization: "Bearer swp_YOUR_PROJECT_API_KEY",
                    },
                  },
                },
              },
              null,
              2
            ),
          },
          {
            type: "callout",
            variant: "sky",
            title: "Client Field Names",
            text: "Some MCP clients use url instead of serverUrl (for example VS Code or Claude Code). Keep the same /mcp URL and Authorization: Bearer swp_... header.",
          },
          {
            type: "h2",
            text: "Available MCP Tools (29 World Tools)",
          },
          {
            type: "ul",
            items: [
              "Read Tools (Read scope): get_world_summary, search_lore, get_lore_entry, search_characters, get_character, list_maps, get_map, get_map_distance, and get_map_image (returns scaled JPEG/PNG + coordinate scaleFactor).",
              "Lore & Character Write Tools (Write scope): create_lore_entry, update_lore_entry, delete_lore_entry, create_character, update_character, and delete_character (supports labeled bidirectional links and ifMatch optimistic concurrency).",
              "Map Write Tools (Write scope): update_map, add_map_location, update_map_location, delete_map_location, add_map_route, update_map_route, delete_map_route, add_route_waypoint, remove_route_waypoint, add_map_region, update_map_region, and delete_map_region.",
              "StoryToken AI Tools (AiTokens scope + Kill-Switch): check_world_continuity and generate_lore_entry (include siteTokenUsage in responses so agents can report ST spend and remaining caps).",
            ],
          },
          {
            type: "callout",
            variant: "amber",
            title: "Map Polygon Edits",
            text: "Region polygons (add_map_region / update_map_region) require accurate 2D pixel coordinates relative to map width x height. Vision-capable agents should inspect get_map_image first or confirm coordinates with you before drawing regions.",
          },
        ],
      },
      {
        id: "world-api-and-mcp/rest-api",
        title: "REST API Reference (/api/v1/world)",
        kicker: "World API & MCP • HTTP Endpoints",
        tag: "REST API",
        summary:
          "Use the scoped REST API from game engines (Unity, Godot, Unreal), scripts, or custom pipelines.",
        body: [
          {
            type: "p",
            text: "Every /api/v1/world/* request authenticates using either Authorization: Bearer swp_<your_key> or X-Api-Key: swp_<your_key>. Single-resource GET endpoints return an ETag header for optimistic concurrency.",
          },
          {
            type: "code",
            label: "Example: Fetch World Summary",
            code: "curl -sS https://your-storywriter-host/api/v1/world \\\n  -H \"Authorization: Bearer swp_YOUR_PROJECT_API_KEY\"",
          },
          {
            type: "h2",
            text: "Read Endpoints (Read Scope)",
          },
          {
            type: "ul",
            items: [
              "GET /api/v1/world: Project summary (title, genre, premise, style guide, and entity counts).",
              "GET /api/v1/world/lore?q=&category=&alwaysInclude=: Search or filter World Bible entries.",
              "GET /api/v1/world/lore/{id}: Full lore entry including publicFacts, secretNotes, triggerKeywords, relatedLore, and relatedCharacters.",
              "GET /api/v1/world/characters?q=&tier=: Search or filter World Characters (Main, Supporting, Npc).",
              "GET /api/v1/world/characters/{id}: Full character profile, relationships, likelyLocations, and relatedLore.",
              "GET /api/v1/world/maps: List all maps with dimensions, distanceUnit, unitsPerPixel, and linked lore.",
              "GET /api/v1/world/maps/{mapId}?includeGeometry=false: Map detail with locations, regions, and routes (waypoints and polygons omitted unless includeGeometry=true).",
              "GET /api/v1/world/maps/{mapId}/distance?from=&to=: Straight-line distance, compass bearing, and direct connecting routes.",
              "GET /api/v1/world/maps/{mapId}/image?maxDimension=1280&format=jpeg&includeOverlays=false: Scaled raster map export with X-Original-*, X-Exported-*, and X-Scale-Factor headers.",
            ],
          },
          {
            type: "h2",
            text: "Write & Linking Endpoints (Write Scope)",
          },
          {
            type: "p",
            text: "Pass the ETag (or updatedAtUtc) via the If-Match header (or expectedUpdatedAtUtc / expectedMapUpdatedAtUtc in JSON) on updates and deletes. Stale writes return 409 Conflict with currentETag and currentUpdatedAtUtc.",
          },
          {
            type: "ul",
            items: [
              "Lore: POST /api/v1/world/lore, PUT /api/v1/world/lore/{id}, DELETE /api/v1/world/lore/{id} (supports labeled bidirectional links; self-links return 400).",
              "Characters: POST /api/v1/world/characters, PUT /api/v1/world/characters/{id}, DELETE /api/v1/world/characters/{id} (scrubs dangling references on delete).",
              "Maps & Pins: PATCH /api/v1/world/maps/{mapId}, plus POST/PATCH/DELETE under /maps/{mapId}/locations.",
              "Routes & Waypoints: POST/PATCH/DELETE under /maps/{mapId}/routes, plus POST /routes/{routeId}/waypoints and DELETE /routes/{routeId}/waypoints/{index}.",
              "Regions: POST/PATCH/DELETE under /maps/{mapId}/regions (polygons require at least 3 finite pixel vertices).",
            ],
          },
          {
            type: "h2",
            text: "StoryToken-Metered AI Endpoints (AiTokens Scope)",
          },
          {
            type: "ul",
            items: [
              "POST /api/v1/world/continuity-check: Audit an existing (loreEntryId) or candidate lore entry against project canon.",
              "POST /api/v1/world/lore/generate: Generate a structured LoreEntry draft from a definition prompt (set save: true to persist; requires Write scope as well).",
              "Metering & Limits: Rate-limited separately (20 req/min per key). Returns 403 if scope or kill-switch is disabled, 402 if wallet lacks ST, or 429 if project/rate limit is reached.",
            ],
          },
        ],
      },
      {
        id: "world-api-and-mcp/agent-skill",
        title: "Agent Skill (SKILL.md)",
        kicker: "World API & MCP • Copy-Paste Skill",
        tag: "Skill",
        summary:
          "Drop this ready-to-use SKILL.md into your AI coding or writing agent so it knows how to configure /mcp, respect StoryToken limits, and edit your world safely.",
        body: [
          {
            type: "p",
            text: "Save the snippet below as SKILL.md in your agent's skills folder (for example ~/.gemini/config/skills/storywriter-world/SKILL.md or .agents/skills/storywriter-world/SKILL.md in a project). It teaches the agent how to help you connect to /mcp and follow StoryWriter's concurrency, map-coordinate, and StoryToken guardrails.",
          },
          {
            type: "code",
            label: "storywriter-world/SKILL.md",
            code: [
              "---",
              "name: storywriter-world",
              "description: Connect to and work with a StoryWriter project's World Bible, Characters, and Maps via the remote /mcp Streamable HTTP endpoint.",
              "---",
              "",
              "# StoryWriter World MCP",
              "",
              "Use this skill whenever the user wants to set up, query, or update their StoryWriter World Bible, characters, or calibrated maps.",
              "",
              "## 1. Setup (`/mcp` Streamable HTTP)",
              "",
              "If the `storywriter-world` MCP tools are not connected yet:",
              "1. Ask the user for their **StoryWriter host URL** (e.g. `https://your-storywriter-host`) and their **project API key** (`swp_ro_...`, `swp_rw_...`, or `swp_ai_...` from `/projects/{ProjectId}` -> **World API & MCP Access**).",
              "2. Add a Streamable HTTP server entry to the user's MCP config (never commit `swp_...` keys into git repositories):",
              "",
              "```json",
              "{",
              "  \"mcpServers\": {",
              "    \"storywriter-world\": {",
              "      \"serverUrl\": \"https://your-storywriter-host/mcp\",",
              "      \"headers\": {",
              "        \"Authorization\": \"Bearer swp_YOUR_PROJECT_API_KEY\"",
              "      }",
              "    }",
              "  }",
              "}",
              "```",
              "",
              "*(Some clients use `url` instead of `serverUrl`; keep the same `/mcp` URL and `Authorization` header.)*",
              "",
              "## 2. Core Workflow & Guardrails",
              "",
              "- **Orient first:** Start with `get_world_summary` to learn the project's genre, premise, style guide, and counts.",
              "- **Search before creating:** Use `search_lore`, `search_characters`, and `list_maps` before calling `create_*` so you don't create duplicate canon.",
              "- **Use optimistic concurrency (`ifMatch`):** Before updating or deleting an entry, fetch it with `get_lore_entry`, `get_character`, or `get_map` and pass its `updatedAtUtc` as `ifMatch`. If a write returns a conflict, re-fetch and retry cleanly.",
              "- **Maps & coordinates:** Call `get_map` (keep `includeGeometry=false` unless needed) and `get_map_distance` for travel calculations. Before placing pins or drawing region polygons (`add_map_region` / `update_map_region`), call `get_map_image` to inspect the map visually and divide exported pixel coordinates by `scaleFactor` to convert back to canonical map space. If you lack visual context or verified coordinates for polygons, warn the user first.",
              "- **Report StoryToken (ST) spend:** `check_world_continuity` and `generate_lore_entry` consume StoryTokens (requires `AiTokens` scope and the project's API ST kill-switch enabled). Always read `siteTokenUsage` from the response and tell the user the ST spent (`siteTokensCharged`), remaining wallet balance (`walletBalanceAfter`), and daily/monthly project limits.",
              "- **Scope boundaries:** Respect the key's scopes (`Read`, `Write`, `AiTokens`). Story chapter prose is never exposed via `/mcp`.",
            ].join("\n"),
          },
          {
            type: "callout",
            variant: "sky",
            title: "Where to Save It",
            text: "For personal use across all projects, save it under your user skills directory (e.g. ~/.gemini/config/skills/storywriter-world/SKILL.md or ~/.claude/skills/storywriter-world/SKILL.md). For a specific game or writing repo, place it in .agents/skills/storywriter-world/SKILL.md.",
          },
        ],
      },
    ],
  },
];
