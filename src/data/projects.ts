import type { Localized } from '@/lib/localized';

export type LocalizedText = Localized<string>;
export type LocalizedTextList = Localized<string[]>;

export interface ArchitectureLayer {
  name: string;
  description: string | LocalizedText;
  items: string[];
}

export interface CodeSample {
  title: string | LocalizedText;
  file: string;
  code: string;
}

export interface CaseStudyMetric {
  label: string | LocalizedText;
  value: string;
  detail: string | LocalizedText;
}

export interface CaseStudy {
  intro: string | LocalizedText;
  context: string | LocalizedText;
  challenge: string | LocalizedText;
  architectureIntro: string | LocalizedText;
  pipelineIntro: string | LocalizedText;
  pipelineSteps: Array<{
    title: string | LocalizedText;
    description: string | LocalizedText;
  }>;
  metrics: CaseStudyMetric[];
}

export interface Project {
  id: string;
  slug: string;
  title: string | LocalizedText;
  description: string | LocalizedText;
  longDescription?: string | LocalizedText;
  thumbnail: string;
  ogImage?: string;
  images: string[];
  technologies: string[];
  category: string | LocalizedText;
  role: string | LocalizedText;
  duration: string | LocalizedText;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  highlights: string[] | LocalizedTextList;
  /** Stacked architecture diagram (layers shown top to bottom). */
  architecture?: {
    title: string | LocalizedText;
    layers: ArchitectureLayer[];
  };
  /** Real code excerpts copied verbatim from the project's public repo. */
  codeSamples?: CodeSample[];
  /** Full case study shown on the project page (Carrefour). */
  caseStudy?: CaseStudy;
  /** Note shown when the source code cannot be shared (proprietary work). */
  proprietaryNote?: string | LocalizedText;
}

export const projectCategories: string[] = ['All', 'Mobile App', 'AI', 'IoT', 'Personal Project'];

export const projects: Project[] = [
  {
    id: 'proj-3',
    slug: 'app-carrefour-espana',
    title: { es: 'App Carrefour España', en: 'Carrefour Spain App' },
    description: {
      es: 'Aplicación móvil Android e iOS de Carrefour España con millones de usuarios activos para compra online y fidelización.',
      en: 'Android and iOS mobile application for Carrefour Spain, serving millions of active users for online shopping and loyalty.',
    },
    longDescription: {
      es: 'Contribución al desarrollo y mantenimiento de la app oficial de Carrefour España, una de las aplicaciones de retail más utilizadas en España. La app permite compra online, gestión de ofertas y fidelización.',
      en: 'Contribution to the development and maintenance of Carrefour Spain’s official app, one of the most used retail apps in Spain. The app supports online purchases, offers, and loyalty features.',
    },
    thumbnail: '/projects/carrefour-thumb.png',
    ogImage: '/projects/og/app-carrefour-espana.png',
    images: [],
    technologies: ['Swift', 'SwiftUI', 'Combine', 'Kotlin', 'Jetpack Compose', 'XCFramework', 'Swift Package Manager', 'Fastlane', 'GitHub Actions', 'GA4', 'REST APIs'],
    category: { es: 'App móvil', en: 'Mobile App' },
    role: { es: 'Senior Mobile Developer', en: 'Senior Mobile Developer' },
    duration: { es: 'Oct 2021 – Actualidad', en: 'Oct 2021 – Present' },
    featured: true,
    highlights: {
      es: [
        'Millones de usuarios activos en Android e iOS',
        'Estabilidad de la app del 50% a cerca del 99% y tiempos de despliegue reducidos en un 30%',
        'Arquitectura limpia y modular, con componentes reutilizables en XCFramework y SPM',
        'Parte del proceso de transformación digital de Carrefour España',
      ],
      en: [
        'Millions of active users on Android and iOS',
        'App stability raised from 50% to around 99% and deployment times reduced by 30%',
        'Clean, modular architecture, with reusable components in XCFramework and SPM',
        'Part of Carrefour Spain’s digital transformation program',
      ],
    },
    architecture: {
      title: { es: 'Arquitectura modular MVVM/MVI', en: 'Modular MVVM/MVI architecture' },
      layers: [
        {
          name: 'Features',
          description: {
            es: 'Funcionalidades de Mi Carrefour para iOS, desarrolladas principalmente en Swift y SwiftUI.',
            en: 'Mi Carrefour features for iOS, built mainly in Swift and SwiftUI.',
          },
          items: ['Swift', 'SwiftUI', 'UIKit', 'Combine', 'Swift Concurrency'],
        },
        {
          name: 'Architecture',
          description: {
            es: 'Arquitectura limpia y modular MVVM/MVI, con separación clara de responsabilidades.',
            en: 'Clean, modular MVVM/MVI architecture with a clear separation of concerns.',
          },
          items: ['MVVM', 'MVI', 'SOLID'],
        },
        {
          name: 'Components',
          description: {
            es: 'Componentes reutilizables empaquetados y distribuidos como módulos.',
            en: 'Reusable components packaged and distributed as modules.',
          },
          items: ['XCFramework', 'Swift Package Manager'],
        },
        {
          name: 'Quality & Delivery',
          description: {
            es: 'Testing, calidad y despliegue automatizados.',
            en: 'Automated testing, quality checks and delivery.',
          },
          items: ['XCTest', 'Swift Testing', 'Firebase Test Lab', 'Fastlane', 'GitHub Actions', 'SonarQube'],
        },
      ],
    },
    caseStudy: {
      intro: {
        es: 'Mi Carrefour es una de las apps de retail más utilizadas en España, con millones de usuarios activos en iOS y Android para compra online, ofertas y fidelización. Trabajo en ella desde octubre de 2021, principalmente en Swift y SwiftUI en iOS. Como Tech Product Owner en funciones de Mi Carrefour, me ocupo del descubrimiento, la toma de requisitos y necesidades de negocio, la gestión de KPIs, la integración de SDKs y APIs y la entrega. También gestiono el backlog y redacto historias de usuario, en coordinación con los equipos de UX y QA, y hago seguimiento de métricas de adopción de producto y retención con GA4.',
        en: 'Mi Carrefour is one of the most used retail apps in Spain, with millions of active users on iOS and Android for online shopping, offers and loyalty. I have worked on it since October 2021, mainly in Swift and SwiftUI on iOS. As acting Tech Product Owner for Mi Carrefour, I handle discovery, gathering requirements and business needs, KPI management, SDK and API integration, and delivery. I also manage the backlog and write user stories, in coordination with UX and QA teams, and I track product adoption and retention metrics with GA4.',
      },
      context: {
        es: 'La app es el canal digital principal de Carrefour España y forma parte de su programa de transformación digital. Cada cambio llega a millones de personas, así que la estabilidad y la velocidad de entrega no son opcionales: son el producto.',
        en: 'The app is Carrefour Spain’s main digital channel and part of its digital transformation program. Every change reaches millions of people, so stability and delivery speed are not optional: they are the product.',
      },
      challenge: {
        es: 'Seguir lanzando funcionalidades para millones de usuarios mientras se mejora la estabilidad de la app y se acortan los tiempos de despliegue, sin romper la experiencia de compra.',
        en: 'Keep shipping features for millions of users while improving app stability and shortening deployment times, without breaking the shopping experience.',
      },
      architectureIntro: {
        es: 'El trabajo se apoya en una arquitectura limpia y modular MVVM/MVI, con componentes reutilizables empaquetados como XCFrameworks y distribuidos con Swift Package Manager, y revisiones de código y guías de estilo en el equipo.',
        en: 'The work builds on a clean, modular MVVM/MVI architecture, with reusable components packaged as XCFrameworks and distributed with Swift Package Manager, plus code reviews and style guides within the team.',
      },
      pipelineIntro: {
        es: 'El flujo de entrega combina testing, integración continua y controles de calidad antes de cada despliegue.',
        en: 'The delivery flow combines testing, continuous integration and quality checks before every release.',
      },
      pipelineSteps: [
        {
          title: { es: 'Revisión de código', en: 'Code review' },
          description: {
            es: 'Revisiones de código y guías de estilo en el equipo.',
            en: 'Code reviews and style guides within the team.',
          },
        },
        {
          title: { es: 'Testing', en: 'Testing' },
          description: {
            es: 'Tests con XCTest y Swift Testing, y Firebase Test Lab.',
            en: 'Testing with XCTest and Swift Testing, and Firebase Test Lab.',
          },
        },
        {
          title: { es: 'CI/CD', en: 'CI/CD' },
          description: {
            es: 'Pipelines automatizados con Fastlane y GitHub Actions.',
            en: 'Automated pipelines with Fastlane and GitHub Actions.',
          },
        },
        {
          title: { es: 'Calidad', en: 'Quality gates' },
          description: {
            es: 'Controles de calidad con SonarQube.',
            en: 'Quality checks with SonarQube.',
          },
        },
        {
          title: { es: 'Despliegue', en: 'Release' },
          description: {
            es: 'Tiempos de despliegue reducidos en un 30%.',
            en: 'Deployment times reduced by 30%.',
          },
        },
      ],
      metrics: [
        {
          label: { es: 'Estabilidad actual de la app', en: 'Current app stability' },
          value: '~99%',
          detail: {
            es: 'Estabilidad de la app del 50% a cerca del 99%, con rediseño, nuevas funcionalidades, desarrollo nativo Swift/SwiftUI, CI/CD y controles de calidad.',
            en: 'App stability raised from 50% to around 99%, with a redesign, new features, native Swift/SwiftUI development, CI/CD and quality checks.',
          },
        },
        {
          label: { es: 'Tiempos de despliegue', en: 'Deployment times' },
          value: '−30%',
          detail: {
            es: 'Reducción de los tiempos de despliegue con pipelines de CI/CD en Fastlane y GitHub Actions.',
            en: 'Deployment times reduced with CI/CD pipelines in Fastlane and GitHub Actions.',
          },
        },
        {
          label: { es: 'Usuarios activos', en: 'Active users' },
          value: 'Millones',
          detail: {
            es: 'Millones de usuarios activos en Android e iOS.',
            en: 'Millions of active users on Android and iOS.',
          },
        },
      ],
    },
    proprietaryNote: {
      es: 'El código de la app de Carrefour es propietario y no se puede compartir. La arquitectura y el pipeline descritos arriba son un resumen de cómo está construido el trabajo, sin código interno.',
      en: 'The Carrefour app code is proprietary and cannot be shared. The architecture and pipeline described above summarise how the work is built, without internal code.',
    },
  },
  {
    id: 'proj-6',
    slug: 'agents-from-scratch',
    title: { es: 'Agents from Scratch', en: 'Agents from Scratch' },
    description: {
      es: 'Proyecto educativo en Python para construir agentes de IA desde cero: orquestación, RAG, memoria y herramientas.',
      en: 'Educational Python project for building AI agents from scratch: orchestration, RAG, memory and tools.',
    },
    longDescription: {
      es: 'Repositorio público con una implementación pequeña y legible de las piezas que hay detrás de un stack de agentes: bucle de llamada a herramientas, salidas estructuradas, orquestación, RAG y memoria. El código no depende de LangChain, LangGraph, LlamaIndex, CrewAI, AutoGen ni frameworks similares. Los tests y ejemplos se ejecutan sin clave de API gracias a un modelo falso determinista; las mismas interfaces hablan con OpenAI, xAI, Ollama u otro servidor HTTP compatible con OpenAI. No hay demo alojada: el código fuente está en GitHub.',
      en: 'Public repository with a small, readable implementation of the pieces behind an agent stack: a tool-calling loop, structured outputs, orchestration, RAG and memory. The code does not depend on LangChain, LangGraph, LlamaIndex, CrewAI, AutoGen or similar frameworks. Tests and examples run without an API key thanks to a deterministic fake model; the same interfaces talk to OpenAI, xAI, Ollama or any other OpenAI-compatible HTTP server. There is no hosted demo: the source code is on GitHub.',
    },
    thumbnail: '/projects/agents-from-scratch-thumb.png',
    ogImage: '/projects/og/agents-from-scratch.png',
    images: [],
    technologies: ['Python', 'RAG', 'AI agents', 'SQLite', 'httpx'],
    category: { es: 'IA', en: 'AI' },
    role: { es: 'Developer', en: 'Developer' },
    duration: { es: 'Dic 2026', en: 'Dec 2026' },
    githubUrl: 'https://github.com/amayucas/agents-from-scratch',
    featured: true,
    highlights: {
      es: [
        'Bucle de agente con llamada a herramientas, salidas estructuradas y límite de pasos',
        'Orquestación: pipelines secuenciales, fan-out en paralelo, supervisor/worker y handoffs',
        'RAG: carga, fragmentación, embeddings, almacén, búsqueda y respuestas con citas',
        'Memoria: recorte de ventana de conversación y recuperación a largo plazo en SQLite',
        'Ejemplos y tests offline con FakeLLM; cliente compatible con OpenAI para modelos en vivo',
      ],
      en: [
        'Agent loop with tool calling, structured outputs and step limits',
        'Orchestration: sequential pipelines, parallel fan-out, supervisor/worker and handoffs',
        'RAG: load, chunk, embed, store, search and answer with citations',
        'Memory: conversation window trimming and SQLite long-term retrieval',
        'Offline examples and tests with FakeLLM; OpenAI-compatible client for live models',
      ],
    },
    architecture: {
      title: { es: 'Flujo del agente', en: 'Agent flow' },
      layers: [
        {
          name: 'Guardrails',
          description: {
            es: 'Comprobaciones de entrada y salida antes y después del bucle del agente.',
            en: 'Input and output checks before and after the agent loop.',
          },
          items: ['guardrails.py'],
        },
        {
          name: 'Agent loop',
          description: {
            es: 'Bucle con llamada a herramientas, salidas estructuradas, límite de pasos y manejo de errores.',
            en: 'Loop with tool calling, structured outputs, step limits and error handling.',
          },
          items: ['Agent', 'structured outputs', 'max_steps'],
        },
        {
          name: 'LLM',
          description: {
            es: 'Protocolo LLM independiente del proveedor, cliente compatible con OpenAI y FakeLLM offline.',
            en: 'Provider-agnostic LLM protocol, OpenAI-compatible client and offline FakeLLM.',
          },
          items: ['LLM', 'OpenAICompatibleLLM', 'FakeLLM'],
        },
        {
          name: 'Tools / RAG / memory',
          description: {
            es: 'Herramientas, recuperación con citas, memoria de conversación y SQLite, delegación y handoff.',
            en: 'Tools, retrieval with citations, conversation and SQLite memory, delegation and handoff.',
          },
          items: ['@tool', 'RAG', 'memory', 'orchestration'],
        },
      ],
    },
    codeSamples: [
      {
        title: {
          es: 'Ejemplo mínimo de uso del README',
          en: 'Minimal usage example from the README',
        },
        file: 'README.md',
        code: `from agents_from_scratch import Agent, FakeLLM, calculator

llm = FakeLLM(
    script=[
        FakeLLM.tool_call("calculator", {"expression": "19 + 23"}),
        FakeLLM.text("19 + 23 equals 42."),
    ]
)
agent = Agent(llm, tools=[calculator])
print(agent.run("What is 19 + 23?").output)`,
      },
    ],
  },
  {
    id: 'proj-7',
    slug: 'guia-servidor-mcp',
    title: { es: 'Guía servidor MCP', en: 'MCP Server Guide' },
    description: {
      es: 'Guía práctica en español para construir un servidor MCP desde cero, con el mismo cuaderno de notas y tareas en Python y TypeScript sobre SQLite.',
      en: 'Practical Spanish guide to building an MCP server from scratch, with the same notes-and-tasks notebook implemented in Python and TypeScript over SQLite.',
    },
    longDescription: {
      es: 'Guía práctica, en español, para construir un servidor Model Context Protocol desde cero. El repositorio incluye dos implementaciones del mismo cuaderno personal, Cuaderno: una en Python y otra en TypeScript. Las dos guardan notas y tareas en SQLite, exponen tools, resources y prompts, y se pueden probar sin claves de API. Cubre tests, CI, hosts como Claude Desktop, Cursor y VS Code, MCP Inspector, seguridad y publicación. No hay demo alojada: el código fuente está en GitHub.',
      en: 'Practical Spanish guide to building a Model Context Protocol server from scratch. The repository includes two implementations of the same personal notebook, Cuaderno: one in Python and one in TypeScript. Both store notes and tasks in SQLite, expose tools, resources and prompts, and can be tried without API keys. It covers tests, CI, hosts such as Claude Desktop, Cursor and VS Code, MCP Inspector, security and publishing. There is no hosted demo: the source code is on GitHub.',
    },
    thumbnail: '/projects/guia-servidor-mcp-thumb.png',
    ogImage: '/projects/og/guia-servidor-mcp.png',
    images: [],
    technologies: ['MCP', 'Python', 'TypeScript', 'SQLite', 'Zod'],
    category: { es: 'IA', en: 'AI' },
    role: { es: 'Developer', en: 'Developer' },
    duration: { es: 'Ene 2027', en: 'Jan 2027' },
    githubUrl: 'https://github.com/amayucas/guia-servidor-mcp',
    featured: true,
    highlights: {
      es: [
        'Mismo servidor Cuaderno en Python y TypeScript, con notas y tareas en SQLite',
        'Tools, resources y prompts: crear y buscar notas, listar tareas, resumir y planificar el día',
        'Tests con un cliente MCP en el mismo proceso; CI en GitHub Actions y Origin',
        'Conexión a Claude Desktop, Cursor y VS Code, y prueba con MCP Inspector',
        'Seguridad: mínimo privilegio, validación, secretos fuera del código y HTTP solo en localhost',
        'Publicación como paquete local o servicio remoto, incluido el registro MCP',
      ],
      en: [
        'The same Cuaderno server in Python and TypeScript, with notes and tasks in SQLite',
        'Tools, resources and prompts: create and search notes, list tasks, summarise and plan the day',
        'Tests with an MCP client in the same process; CI on GitHub Actions and Origin',
        'Connect to Claude Desktop, Cursor and VS Code, and try the server with MCP Inspector',
        'Security: least privilege, input validation, secrets kept out of code, and HTTP on localhost only',
        'Publishing as a local package or remote service, including the MCP Registry',
      ],
    },
    architecture: {
      title: { es: 'Piezas de MCP', en: 'MCP pieces' },
      layers: [
        {
          name: 'Host',
          description: {
            es: 'La aplicación que usa la persona: Claude Desktop, Cursor o VS Code.',
            en: 'The application the person uses: Claude Desktop, Cursor or VS Code.',
          },
          items: ['Claude Desktop', 'Cursor', 'VS Code'],
        },
        {
          name: 'MCP client',
          description: {
            es: 'La parte del host que habla MCP. Hay un cliente por cada servidor conectado.',
            en: 'The part of the host that speaks MCP. There is one client per connected server.',
          },
          items: ['stdio', 'Streamable HTTP'],
        },
        {
          name: 'Cuaderno server',
          description: {
            es: 'Tools para actuar, resources de lectura y prompts que la persona elige por nombre.',
            en: 'Tools to act, read-only resources, and prompts the person picks by name.',
          },
          items: ['tools', 'resources', 'prompts'],
        },
        {
          name: 'SQLite',
          description: {
            es: 'Notas y tareas en un fichero local. Por defecto data/cuaderno.db; CUADERNO_DB cambia la ruta.',
            en: 'Notes and tasks in a local file. Default path data/cuaderno.db; CUADERNO_DB changes it.',
          },
          items: ['notes', 'tasks'],
        },
      ],
    },
    codeSamples: [
      {
        title: {
          es: 'Servidor mínimo con MCPServer, del README',
          en: 'Minimal MCPServer example from the README',
        },
        file: 'README.md',
        code: `from mcp.server import MCPServer

mcp = MCPServer("Cuaderno")

@mcp.tool()
def create_note(title: str, body: str) -> str:
    """Guarda una nota personal."""
    return f"Guardada: {title}"`,
      },
    ],
  },
  {
    id: 'proj-1',
    slug: 'ryanair-lab',
    title: { es: 'Ryanair Finder (iOS)', en: 'Ryanair Finder (iOS)' },
    description: {
      es: 'App iOS para buscar vuelos de Ryanair con SwiftUI moderno, async/await y arquitectura MVVM limpia.',
      en: 'iOS app to search Ryanair flights using modern SwiftUI, async/await and a clean MVVM architecture.',
    },
    longDescription: {
      es: 'Aplicación iOS que permite buscar vuelos de Ryanair seleccionando origen, destino y fecha de salida. Desarrollada con las últimas características de SwiftUI, gestión de estado, y una arquitectura clara para facilitar la expansión.',
      en: 'iOS application that lets users search Ryanair flights by selecting origin, destination, and departure date. Built with the latest SwiftUI features, state management, and a clean architecture designed for future expansion.',
    },
    thumbnail: '/projects/ryanair-thumb.png',
    ogImage: '/projects/og/ryanair-lab.png',
    images: [],
    technologies: ['Swift 5', 'SwiftUI', 'MVVM', 'async/await', 'Codable', 'iOS 16+'],
    category: { es: 'Proyecto personal', en: 'Personal Project' },
    role: { es: 'Developer', en: 'Developer' },
    duration: { es: 'Sep 2025', en: 'Sep 2025' },
    githubUrl: 'https://github.com/amayucas/Ryanair_lab',
    featured: true,
    highlights: {
      es: [
        'Arquitectura MVVM con separación limpia de responsabilidades',
        'Concurrencia moderna con async/await y @MainActor',
        'Búsqueda y filtrado de estaciones Ryanair en tiempo real',
        'Manejo de estados: carga, vacío y error con feedback visual',
      ],
      en: [
        'MVVM architecture with clean separation of responsibilities',
        'Modern concurrency using async/await and @MainActor',
        'Live search and filtering of Ryanair stations',
        'State handling for loading, empty, and error views with visual feedback',
      ],
    },
    architecture: {
      title: { es: 'Arquitectura MVVM', en: 'MVVM architecture' },
      layers: [
        {
          name: 'Views',
          description: {
            es: 'Vistas SwiftUI: formulario de búsqueda, selectores de estación y filas de vuelo, con estados de carga, vacío y error.',
            en: 'SwiftUI views: search form, station pickers and flight rows, with loading, empty and error states.',
          },
          items: ['ContentView', 'StationPickerView', 'FlightRowView'],
        },
        {
          name: 'ViewModel',
          description: {
            es: 'ObservableObject en @MainActor con estado @Published: estaciones, filtros, pasajeros y resultados.',
            en: '@MainActor ObservableObject with @Published state: stations, filters, passengers and results.',
          },
          items: ['AppViewModel'],
        },
        {
          name: 'Network',
          description: {
            es: 'Red con async/await, URLSession y decodificación Codable.',
            en: 'Networking with async/await, URLSession and Codable decoding.',
          },
          items: ['APIService', 'fetchStations()', 'searchFlights(_:)'],
        },
        {
          name: 'API',
          description: {
            es: 'API de disponibilidad de Ryanair y catálogo de estaciones.',
            en: 'Ryanair availability API and stations catalogue.',
          },
          items: ['ryanair.com/api/v4/Availability', 'stations.json'],
        },
      ],
    },
    codeSamples: [
      {
        title: {
          es: 'Carga de estaciones con async/await y Codable',
          en: 'Loading stations with async/await and Codable',
        },
        file: 'Network/ApiService.swift',
        code: `func fetchStations() async throws -> [Station] {
    let req = makeRequest(url: stationsURL)
    let (data, resp) = try await URLSession.shared.data(for: req)
    guard let http = resp as? HTTPURLResponse, (200..<300).contains(http.statusCode) else {
        throw URLError(.badServerResponse)
    }
    let decoded = try JSONDecoder().decode(StationsResponse.self, from: data)
    return decoded.stations
}`,
      },
      {
        title: {
          es: 'Búsqueda de vuelos en el ViewModel (@MainActor)',
          en: 'Flight search in the ViewModel (@MainActor)',
        },
        file: 'ViewModel/ViewModel.swift',
        code: `// Search flights with the selected options
func search() async {
    guard let o = selectedOrigin?.code, let d = selectedDestination?.code else {
        errorMessage = "Select at least one origin and destination"; return
    }

    isLoading = true
    errorMessage = nil
    results = []

    do {
        let q = APIService.FlightQuery(origin: o, destination: d, dateOut: dateOut, adt: adt, teen: teen, chd: chd)
        let resp = try await APIService.shared.searchFlights(q)

        currency = resp.currency
        self.results = resp.trips.flatMap { $0.dates.flatMap { $0.flights } }

        if results.isEmpty {
            self.showNoFlightsAlert = true
        }

    } catch {
        self.errorMessage = "Could not load airports list. Please try again."
        self.showError = true // Asegúrate de mostrar el error
    }

    isLoading = false
}`,
      },
    ],
  },
  {
    id: 'proj-2',
    slug: 'mymeds',
    title: { es: 'MyMeds – Medication Log', en: 'MyMeds – Medication Log' },
    description: {
      es: 'App iOS para registrar la toma de medicamentos con SwiftUI + MVVM, persistencia con Core Data y micro-interacciones nativas.',
      en: 'iOS app for tracking medication intake with SwiftUI + MVVM, Core Data persistence, and native micro-interactions.',
    },
    longDescription: {
      es: 'MyMeds es una app de salud personal para llevar el control de la ingesta de medicamentos. Permite seleccionar medicamento, introducir dosis, elegir fecha/hora y añadir nota personal.',
      en: 'MyMeds is a personal health app for tracking medication intake. It allows users to select a medicine, enter dosage, choose date and time, and add personal notes.',
    },
    thumbnail: '/projects/mymeds-thumb.png',
    ogImage: '/projects/og/mymeds.png',
    images: [],
    technologies: ['Swift', 'SwiftUI', 'MVVM', 'Core Data', 'iOS 17+'],
    category: { es: 'Proyecto personal', en: 'Personal Project' },
    role: { es: 'Developer', en: 'Developer' },
    duration: { es: 'Nov 2025', en: 'Nov 2025' },
    githubUrl: 'https://github.com/amayucas/MyMeds',
    featured: true,
    highlights: {
      es: [
        'Persistencia de registros con Core Data entre sesiones',
        'Timeline inversa con swipe-to-delete',
        'Haptic feedback y efectos de material blur nativos',
        'Sin dependencias externas, 100% Swift',
      ],
      en: [
        'Core Data persistence for records across sessions',
        'Reverse timeline with swipe-to-delete interactions',
        'Native haptic feedback and blur material effects',
        'No external dependencies, 100% Swift',
      ],
    },
    architecture: {
      title: { es: 'Arquitectura MVVM', en: 'MVVM architecture' },
      layers: [
        {
          name: 'Views',
          description: {
            es: 'Vistas SwiftUI con materiales nativos, haptics y swipe-to-delete.',
            en: 'SwiftUI views with native materials, haptics and swipe-to-delete.',
          },
          items: ['ContentView', 'TimeLineList', 'TimeLineRow', 'AddMed', 'EmptyState'],
        },
        {
          name: 'ViewModel',
          description: {
            es: 'ObservableObject que expone los registros con @Published y las operaciones de añadir y eliminar.',
            en: 'ObservableObject exposing the logs with @Published, plus add and delete operations.',
          },
          items: ['MedicationViewModel'],
        },
        {
          name: 'Model',
          description: {
            es: 'Tipo de valor para cada registro de medicación.',
            en: 'Value type for each medication log.',
          },
          items: ['MedModel: Identifiable, Equatable, Codable'],
        },
        {
          name: 'Persistence',
          description: {
            es: 'Persistencia con Core Data: los registros se conservan entre sesiones.',
            en: 'Core Data persistence: records are kept across sessions.',
          },
          items: ['Core Data', 'CoreController', 'MedicationLog'],
        },
      ],
    },
    codeSamples: [
      {
        title: {
          es: 'El modelo de cada registro',
          en: 'The model behind each log entry',
        },
        file: 'Models/MedModel.swift',
        code: `struct MedModel: Identifiable, Equatable, Codable {
    let id: UUID
    let medicationName: String
    let dosage: String
    let timestamp: Date
    let notes: String?
}`,
      },
      {
        title: {
          es: 'Estado vacío o timeline, según haya registros',
          en: 'Empty state or timeline, depending on the logs',
        },
        file: 'ContentView.swift',
        code: `Group {
    if vm.logs.isEmpty {
        EmptyState { showingAdd = true }
    } else {
        TimeLineList(logs: vm.logs)
    }
}`,
      },
    ],
  },
  {
    id: 'proj-7',
    slug: 'carrefour-hr-app',
    title: { es: 'App interna de RR. HH. · Carrefour', en: 'Internal HR app · Carrefour' },
    description: {
      es: 'App creada desde cero para una plantilla de 50.000 empleados.',
      en: 'App built from scratch for a 50,000-employee workforce.',
    },
    longDescription: {
      es: 'App interna de RR. HH. de Carrefour, creada desde cero para una plantilla de 50.000 empleados.',
      en: 'Carrefour internal HR app, built from scratch for a 50,000-employee workforce.',
    },
    thumbnail: '',
    images: [],
    technologies: ['iOS', 'Android'],
    category: { es: 'App móvil', en: 'Mobile App' },
    role: { es: 'Mobile Developer', en: 'Mobile Developer' },
    duration: { es: 'Oct 2021 – Actualidad', en: 'Oct 2021 – Present' },
    featured: true,
    highlights: {
      es: [
        'App creada desde cero para una plantilla de 50.000 empleados',
        'Producto interno de Carrefour para iOS y Android',
      ],
      en: [
        'App built from scratch for a 50,000-employee workforce',
        'Internal Carrefour product for iOS and Android',
      ],
    },
    proprietaryNote: {
      es: 'El código de esta app interna de Carrefour es propietario y no se puede compartir.',
      en: 'The code for this internal Carrefour app is proprietary and cannot be shared.',
    },
  },
  {
    id: 'proj-8',
    slug: 'imbox',
    title: { es: 'IMbox.me', en: 'IMbox.me' },
    description: {
      es: 'Aplicación Android de mensajería empresarial: desarrollo y diseño, coordinando con varios equipos.',
      en: 'Android business-messaging app: development and design, coordinating with several teams.',
    },
    longDescription: {
      es: 'Desarrollador y diseñador de la aplicación Android de IMbox.me, con coordinación con varios equipos de desarrolladores.',
      en: 'Android developer and designer for the IMbox.me application, coordinating with several development teams.',
    },
    thumbnail: '/logos/imbox.png',
    images: [],
    technologies: ['Android SDK', 'Java', 'Android'],
    category: { es: 'App móvil', en: 'Mobile App' },
    role: { es: 'Android Developer', en: 'Android Developer' },
    duration: { es: 'Feb 2020 – Oct 2021', en: 'Feb 2020 – Oct 2021' },
    liveUrl: 'https://www.imbox.me',
    featured: true,
    highlights: {
      es: [
        'Aplicación Android de mensajería empresarial',
        'Trabajo en un entorno ágil',
      ],
      en: [
        'Android business-messaging application',
        'Work in an agile environment',
      ],
    },
  },
  {
    id: 'proj-9',
    slug: 'carrefour-transport-app',
    title: { es: 'App de transporte · Carrefour', en: 'Transport app · Carrefour' },
    description: {
      es: 'Colaboración en la app de transporte de Carrefour.',
      en: 'Collaboration on the Carrefour transport app.',
    },
    thumbnail: '',
    images: [],
    technologies: ['Carrefour'],
    category: { es: 'App móvil', en: 'Mobile App' },
    role: { es: 'Mobile Developer', en: 'Mobile Developer' },
    duration: { es: 'Oct 2021 – Actualidad', en: 'Oct 2021 – Present' },
    featured: false,
    highlights: {
      es: ['Colaboración en la app de transporte de Carrefour'],
      en: ['Collaboration on the Carrefour transport app'],
    },
    proprietaryNote: {
      es: 'El código de esta app de Carrefour es propietario y no se puede compartir.',
      en: 'The code for this Carrefour app is proprietary and cannot be shared.',
    },
  },
  {
    id: 'proj-4',
    slug: 'iot-energy-monitoring',
    title: { es: 'IoT Energy Efficiency Monitoring', en: 'IoT Energy Efficiency Monitoring' },
    description: {
      es: 'Sistema IoT de monitorización ambiental y energética con firmware Arduino, comunicación XBee/serie y concentrador en Raspberry Pi.',
      en: 'IoT environmental and energy monitoring system using Arduino firmware, XBee/serial communication, and a Raspberry Pi concentrator.',
    },
    longDescription: {
      es: 'Proyecto de ingeniería IoT que despliega un prototipo de adquisición de medidas (temperatura, humedad, luminosidad, movimiento, corriente) para analizar la eficiencia energética.',
      en: 'An IoT engineering project implementing a measurement prototype to capture temperature, humidity, light, motion, and current data for energy-efficiency analysis.',
    },
    thumbnail: '/projects/iot-thumb.png',
    ogImage: '/projects/og/iot-energy-monitoring.png',
    images: [],
    technologies: ['Java', 'Arduino', 'C++', 'Raspberry Pi', 'MQTT', 'XBee', 'JSON'],
    category: { es: 'IoT', en: 'IoT' },
    role: { es: 'Developer', en: 'Developer' },
    duration: { es: '2019', en: '2019' },
    githubUrl: 'https://github.com/amayucas/iot-energy-efficiency-monitoring',
    featured: false,
    highlights: {
      es: [
        'Arquitectura completa: sensores → Arduino → XBee → Raspberry Pi → MQTT',
        'Sensores: temperatura, humedad, luminosidad, corriente y movimiento',
        'Concentrador Java con broker MQTT y filtros JSON',
        'Proyecto académico UPM con informe técnico completo',
      ],
      en: [
        'Complete architecture: sensors → Arduino → XBee → Raspberry Pi → MQTT',
        'Sensors: temperature, humidity, light, current, and motion',
        'Java concentrator with MQTT broker and JSON filters',
        'UPM academic project with full technical report',
      ],
    },
  },
  {
    id: 'proj-5',
    slug: 'be-real-talent-app',
    title: { es: 'Be Real Talent App', en: 'Be Real Talent App' },
    description: {
      es: 'Plataforma mobile para conectar empresas con talento tecnológico. Desarrollo de funcionalidades desde las etapas iniciales del producto.',
      en: 'Mobile platform connecting companies with technology talent. Development of product features from the early stages.',
    },
    longDescription: {
      es: 'Desarrollo de parte de las funcionalidades de la aplicación Be Real Talent, una startup de Madrid que conecta empresas con perfiles tecnológicos. Trabajo en entorno ágil y entregas iterativas.',
      en: 'Development of several features for the Be Real Talent app, a Madrid startup connecting companies with technology profiles. Work was carried out in an agile environment with iterative deliveries.',
    },
    thumbnail: '/projects/beretalent-thumb.png',
    ogImage: '/projects/og/be-real-talent-app.png',
    images: [],
    technologies: ['Android', 'Kotlin', 'iOS', 'Swift', 'REST APIs'],
    category: { es: 'App móvil', en: 'Mobile App' },
    role: { es: 'Mobile Developer', en: 'Mobile Developer' },
    duration: { es: 'Mar 2017 – Nov 2018', en: 'Mar 2017 – Nov 2018' },
    featured: false,
    highlights: {
      es: [
        'Desarrollo responsable y en tiempo de las funcionalidades',
        'Trabajo en startup en etapas tempranas del producto',
        'Apps nativas Android e iOS',
      ],
      en: [
        'Responsible and timely delivery of product features',
        'Work in a startup during early product stages',
        'Native Android and iOS apps',
      ],
    },
  },
];

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectsByCategory(category: string): Project[] {
  if (category === 'All') return projects;
  return projects.filter((project) => {
    if (typeof project.category === 'string') return project.category === category;
    return project.category.es === category || project.category.en === category;
  });
}

export function getAllProjectTechnologies(): string[] {
  const techSet = new Set<string>();
  projects.forEach((project) => {
    project.technologies.forEach((tech) => techSet.add(tech));
  });
  return Array.from(techSet).sort();
}

export function getProjectCountByCategory(): Record<string, number> {
  const counts: Record<string, number> = { All: projects.length };

  projectCategories.slice(1).forEach((category) => {
    counts[category] = projects.filter((p) => {
      if (typeof p.category === 'string') return p.category === category;
      return p.category.es === category || p.category.en === category;
    }).length;
  });

  return counts;
}

export function searchProjects(query: string): Project[] {
  const lowerQuery = query.toLowerCase();
  return projects.filter(
    (project) =>
      (typeof project.title === 'string' ? project.title : project.title.es).toLowerCase().includes(lowerQuery) ||
      (typeof project.description === 'string' ? project.description : project.description.es).toLowerCase().includes(lowerQuery) ||
      project.technologies.some((tech) => tech.toLowerCase().includes(lowerQuery)),
  );
}

export function getRelatedProjects(currentSlug: string, limit: number = 3): Project[] {
  const current = getProjectBySlug(currentSlug);
  if (!current) return [];

  const currentCategory = typeof current.category === 'string' ? current.category : current.category.es;

  return projects
    .filter((p) => {
      if (p.slug === currentSlug) return false;
      const cat = typeof p.category === 'string' ? p.category : p.category.es;
      return cat === currentCategory;
    })
    .slice(0, limit);
}
