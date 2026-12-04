import heroCantileverVilla from '../assets/images/hero_cantilever_villa_1796353169667.jpg';
import projectPrivateResidence from '../assets/images/project_private_residence_1796353169500.jpg';
import projectUrbanHouse from '../assets/images/project_urban_house_1796353170682.jpg';
import projectCulturalSpace from '../assets/images/project_cultural_space_1796353170804.jpg';
import ctaPavilionSkyline from '../assets/images/cta_pavilion_skyline_1796353170984.jpg';
import logoWhite from '../assets/images/logo-white.png';
import logoBlack from '../assets/images/logo-black.png';

export type ProjectCategory = 'All' | 'Residential' | 'Urban' | 'Cultural';

export interface ProjectGalleryView {
  id: string;
  label: string;
  caption: string;
  image: string;
  cropClass?: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  year: string;
  location: string;
  category: Exclude<ProjectCategory, 'All'>;
  area: string;
  client: string;
  materiality: string;
  concept: string;
  image: string;
  alt: string;
  summary: string;
  narrative: string[];
  gallery: ProjectGalleryView[];
  featured: boolean;
}

export interface HeroSlide {
  id: string;
  index: string;
  kicker: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  image: string;
  alt: string;
  projectId: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  category: string;
  title: string;
  readTime: string;
  excerpt: string;
  body: string[];
}

export const STUDIO_EMAIL = 'info@forma.studio';

export const LOGO_WHITE = logoWhite;
export const LOGO_BLACK = logoBlack;

export const CTA_BANNER_IMAGE = ctaPavilionSkyline;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-01',
    index: '01',
    kicker: 'Architecture Studio',
    titleLine1: 'SPACES',
    titleLine2: 'THAT SPEAK.',
    subtitle: 'Architecture shaped by light, form & purpose.',
    image: heroCantileverVilla,
    alt: 'Cantilevered board-formed concrete luxury villa overlooking twilight mountains and reflecting pool',
    projectId: 'cantilever-villa',
  },
  {
    id: 'slide-02',
    index: '02',
    kicker: 'Cultural Architecture',
    titleLine1: 'SCULPTED',
    titleLine2: 'IN CONCRETE.',
    subtitle: 'Civic volumes calibrated to shadow, reflection, and acoustics.',
    image: projectCulturalSpace,
    alt: 'Curved concrete cultural pavilion with warm illuminated glass atrium reflected in dark water basin',
    projectId: 'cultural-space',
  },
  {
    id: 'slide-03',
    index: '03',
    kicker: 'Horizon Pavilion',
    titleLine1: 'QUIET',
    titleLine2: 'PERMANENCE.',
    subtitle: 'Monolithic structures anchored between water, stone, and sky.',
    image: ctaPavilionSkyline,
    alt: 'Minimalist concrete waterfront pavilion framing distant city skyline at dusk',
    projectId: 'horizon-pavilion',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'private-residence',
    index: '01',
    title: 'PRIVATE RESIDENCE',
    year: '2023',
    location: 'LAHORE, PAKISTAN',
    category: 'Residential',
    area: '740 m²',
    client: 'Private Commission',
    materiality: 'Board-Formed Concrete, Burma Teak, Low-Iron Glass',
    concept: 'Suspended horizontal planes cantilevered above a shaded stone arrival plinth, using vertical timber screens to modulate intense Punjab daylight.',
    image: projectPrivateResidence,
    alt: 'Two-story concrete and vertical timber private residence with cantilevered glass balcony at dusk',
    summary:
      'A serene two-level family sanctuary balancing exposed cast concrete cantilevers with warm vertical timber screens for natural solar shading.',
    narrative: [
      'Set within a wooded enclave in Lahore, Private Residence explores how heavy monolithic concrete planes can feel weightless through precise horizontal overhangs and recessed glazing.',
      'Vertical Burma teak louvers temper harsh afternoon heat while casting shifting linear shadows across the stone courtyard throughout the day. At dusk, warm interior lighting reveals the dialogue between raw structural concrete and tactile timber.',
    ],
    gallery: [
      {
        id: 'exterior',
        label: 'Primary Exterior',
        caption: 'West dusk elevation showing cantilevered concrete deck and recessed illuminated entry steps.',
        image: projectPrivateResidence,
      },
      {
        id: 'detail',
        label: 'Timber & Concrete Detail',
        caption: 'Close study of board-formed concrete grain meeting vertical Burma teak solar louvers.',
        image: projectPrivateResidence,
        cropClass: 'scale-150 object-[72%_32%]',
      },
      {
        id: 'courtyard',
        label: 'Terrace Threshold',
        caption: 'Evening indoor-outdoor continuity across the sheltered dining and garden loggia.',
        image: heroCantileverVilla,
        cropClass: 'object-center',
      },
    ],
    featured: true,
  },
  {
    id: 'urban-house',
    index: '02',
    title: 'URBAN HOUSE',
    year: '2022',
    location: 'ISLAMABAD, PAKISTAN',
    category: 'Urban',
    area: '510 m²',
    client: 'Margalla Foothills Estate',
    materiality: 'Cast-in-Place Concrete, Bronze Timber Louvers, Basalt',
    concept: 'Two monolithic concrete flank walls frame a double-height louvered lantern, shielding domestic life from street noise while drawing in north light.',
    image: projectUrbanHouse,
    alt: 'Monolithic urban concrete house with double-height timber louvers and warm interior glow',
    summary:
      'An inward-facing urban dwelling defined by two monumental concrete shear walls framing a double-height louvered glass lantern.',
    narrative: [
      'Positioned on a compact urban parcel in Islamabad, the design prioritizes acoustic calm and visual privacy without sacrificing natural daylight.',
      'Full-height architectural louvers rhythmically filter street views while allowing soft north light to wash across the double-height living gallery and sculptural cantilevered stair.',
    ],
    gallery: [
      {
        id: 'exterior',
        label: 'Street Facade',
        caption: 'Double-height bronze-toned timber louver screen set between cast-in-place shear walls.',
        image: projectUrbanHouse,
      },
      {
        id: 'louver-detail',
        label: 'Atrium Lantern',
        caption: 'Warm interior stairwell illumination filtering outward through rhythmic vertical timber fins.',
        image: projectUrbanHouse,
        cropClass: 'scale-150 object-[48%_42%]',
      },
      {
        id: 'material-study',
        label: 'Courtyard Canopy',
        caption: 'Complementary stone terrace study demonstrating passive shading depth.',
        image: ctaPavilionSkyline,
      },
    ],
    featured: true,
  },
  {
    id: 'cultural-space',
    index: '03',
    title: 'CULTURAL SPACE',
    year: '2021',
    location: 'DUBAI, UAE',
    category: 'Cultural',
    area: '3,200 m²',
    client: 'Alserkal Cultural Foundation',
    materiality: 'Post-Tensioned Shell Concrete, Acoustic Glazing, Limestone',
    concept: 'Interlocking curved concrete shells rise from a dark basalt reflecting basin, channeling breezes and guiding visitors into a luminous central atrium.',
    image: projectCulturalSpace,
    alt: 'Sculptural curved concrete cultural center mirrored in a calm dark reflecting basin',
    summary:
      'A civic exhibition forum and chamber hall formed by interlocking curved concrete ribbons rising above a tranquil black-basalt reflecting basin.',
    narrative: [
      'Conceived as an urban oasis for contemporary art and public discourse, Cultural Space replaces rigid orthogonal walls with fluid structural shells that guide visitors intuitively from sunlit plaza to shaded atrium.',
      'A surrounding shallow reflecting pool cools incoming breezes via passive evaporation while doubling the architectural silhouette at twilight.',
    ],
    gallery: [
      {
        id: 'exterior',
        label: 'Water Basin Axis',
        caption: 'Symmetrical twilight reflection of the curved concrete shells across the evaporative basin.',
        image: projectCulturalSpace,
      },
      {
        id: 'atrium-arch',
        label: 'Atrium Vault',
        caption: 'Detail of structural glazing mullions curving beneath the post-tensioned concrete arch.',
        image: projectCulturalSpace,
        cropClass: 'scale-150 object-[52%_36%]',
      },
      {
        id: 'waterfront-context',
        label: 'Plaza Approach',
        caption: 'Monolithic stone terrace and deep shaded overhang along the waterfront promenade.',
        image: ctaPavilionSkyline,
      },
    ],
    featured: true,
  },
  {
    id: 'cantilever-villa',
    index: '04',
    title: 'CANTILEVER VILLA',
    year: '2024',
    location: 'MUSCAT, OMAN',
    category: 'Residential',
    area: '920 m²',
    client: 'Coastal Ridge Commission',
    materiality: 'Architectural Concrete, Anodized Bronze, Travertine',
    concept: 'Anchored to natural bedrock at the rear while projecting 7.5 meters horizontally over an infinity water plane toward the coastal ridge.',
    image: heroCantileverVilla,
    alt: 'Cantilevered concrete villa projecting above infinity pool against mountain backdrop',
    summary:
      'A dramatic cliffside residence extending 7.5 meters over an infinity water plane toward coastal mountain ridges.',
    narrative: [
      'Engineered to preserve the natural rock contours beneath it, Cantilever Villa anchors its service core into the hillside while projecting its primary living volume horizontally toward the horizon.',
      'Frameless corner glazing dissolves the boundary between interior hearth and mountain air.',
    ],
    gallery: [
      {
        id: 'exterior',
        label: 'Ridge Elevation',
        caption: 'Full twilight profile showing the 7.5-meter structural cantilever above the infinity basin.',
        image: heroCantileverVilla,
      },
      {
        id: 'glass-corner',
        label: 'Corner Glazing',
        caption: 'Frameless structural glass living pavilion glowing above raw board-formed concrete.',
        image: heroCantileverVilla,
        cropClass: 'scale-150 object-[38%_46%]',
      },
      {
        id: 'private-wing',
        label: 'Guest Wing',
        caption: 'Secondary residential volume articulated in concrete and warm timber slats.',
        image: projectPrivateResidence,
      },
    ],
    featured: false,
  },
  {
    id: 'horizon-pavilion',
    index: '05',
    title: 'HORIZON PAVILION',
    year: '2022',
    location: 'ABU DHABI, UAE',
    category: 'Cultural',
    area: '1,450 m²',
    client: 'Saadiyat Waterfront Trust',
    materiality: 'Honed Travertine, Raw Cast Concrete, Courtyard Flora',
    concept: 'Architecture distilled to shade, stone, and horizon—a 14-meter concrete canopy pierced by a single courtyard oculus.',
    image: ctaPavilionSkyline,
    alt: 'Monumental concrete pavilion canopy framing courtyard tree and distant skyline',
    summary:
      'A contemplative waterfront gallery organized around an open-sky courtyard tree and a sweeping 14-meter concrete canopy.',
    narrative: [
      'Horizon Pavilion distills civic architecture down to three primary elements: shade, stone, and horizon.',
      'A central roof aperture frames a single mature courtyard tree, marking the passage of solar noon across honed travertine paving while framing distant city silhouettes across calm water.',
    ],
    gallery: [
      {
        id: 'exterior',
        label: 'Waterfront Terrace',
        caption: 'Sweeping cantilevered roof canopy framing the courtyard tree and distant dusk skyline.',
        image: ctaPavilionSkyline,
      },
      {
        id: 'oculus',
        label: 'Courtyard Oculus',
        caption: 'Detail of the sky aperture and honed travertine paving joints.',
        image: ctaPavilionSkyline,
        cropClass: 'scale-150 object-[55%_55%]',
      },
      {
        id: 'cultural-companion',
        label: 'Sculptural Hall',
        caption: 'Companion cultural commission exploring curved concrete acoustics.',
        image: projectCulturalSpace,
      },
    ],
    featured: false,
  },
];

export const STUDIO_METRICS = [
  { value: '14', label: 'Years in Practice' },
  { value: '38', label: 'Completed Works' },
  { value: '09', label: 'Design Citations' },
  { value: '03', label: 'Regional Studios' },
];

export const DISCIPLINES = [
  {
    index: '01',
    title: 'Architectural Design',
    description:
      'Site-responsive residences, cultural landmarks, and urban structures conceived from structural honesty and proportional clarity.',
  },
  {
    index: '02',
    title: 'Interior Spatiality',
    description:
      'Cohesive interior architecture uniting custom millwork, monolithic stone surfaces, and calibrated daylight modulation.',
  },
  {
    index: '03',
    title: 'Cultural & Civic Forms',
    description:
      'Public pavilions, galleries, and reflective landscapes engineered for enduring civic presence and acoustic stillness.',
  },
  {
    index: '04',
    title: 'Climate & Materiality',
    description:
      'Passive thermal mass, deep solar cantilevers, and regional stone craft tailored for arid and temperate geographies.',
  },
];

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'light-as-structure',
    date: 'October 2025',
    category: 'Monograph',
    title: 'Light as Structural Material in Monolithic Concrete',
    readTime: '4 min read',
    excerpt:
      'How recessed roof apertures and timber louvers transform heavy cast-in-place concrete into an instrument for measuring daylight.',
    body: [
      'Concrete is frequently misunderstood as an inert or purely defensive material. When poured against rough-sawn timber formwork and paired with deliberate sky apertures, it becomes remarkably sensitive to subtle shifts in atmospheric light.',
      'In our recent residential commissions across Lahore and Islamabad, we begin every section study not with surface ornament, but with solar angle diagrams at solstice and equinox. Deep cantilevers shield glazing from high summer glare while inviting low winter sun deep across honed stone floors.',
      'Shadow is not the absence of light—it is the primary volume that gives architectural form legibility.',
    ],
  },
  {
    id: 'water-and-threshold',
    date: 'July 2025',
    category: 'Exhibition Essay',
    title: 'Threshold, Reflection & Passive Cooling Across Arid Courtyards',
    readTime: '5 min read',
    excerpt:
      'Notes from our Dubai Cultural Space study on still water planes, evaporative microclimates, and acoustic compression.',
    body: [
      'Before a visitor crosses the glass threshold of a public building, the exterior approach establishes emotional tempo. By introducing a wide, still water plane along the entry axis, ambient street noise softens and the building doubles its sculptural presence.',
      'Historically, courtyard water basins across South Asia and the Gulf functioned simultaneously as poetic mirror and thermal regulator. Our contemporary reinterpretation pairs shallow dark-basalt pools with cross-ventilated shaded loggias.',
    ],
  },
  {
    id: 'quiet-urban-density',
    date: 'March 2025',
    category: 'Studio Notes',
    title: 'Designing Quiet Sanctuaries Inside Dense Urban Plots',
    readTime: '3 min read',
    excerpt:
      'Using solid flank walls, vertical bronze-toned louvers, and internal light wells to cultivate stillness within tight city boundaries.',
    body: [
      'Contemporary urban plots rarely offer panoramic horizons. Rather than fighting neighboring structures with excessive ornament, we turn the architectural section inward.',
      'By anchoring lateral boundaries with disciplined concrete mass and opening the central spine to sky-lit gardens, an urban house achieves the serenity of a hillside retreat.',
    ],
  },
];
