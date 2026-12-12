// The tools that have a logo on the Skills & Tools wall. This tiny list
// ships with the page so logo tiles keep their square from the first
// paint; the logo paths themselves (lib/tool-icons.ts) load on demand.
export const TOOL_LOGO_NAMES = [
  'Arduino',
  'Bootstrap',
  'Burp Suite',
  'cPanel',
  'Express',
  'Flask',
  'Flutter',
  'Git',
  'GitHub',
  'Google Gemini',
  'JavaScript',
  'Keras',
  'Linux',
  'Metasploit',
  'MongoDB',
  'MySQL',
  'Next.js',
  'Node.js',
  'NumPy',
  'OpenCV',
  'Pandas',
  'PHP',
  'Python',
  'React',
  'scikit-learn',
  'Streamlit',
  'Tailwind CSS',
  'TensorFlow',
  'TypeScript',
  'Vercel',
  'Wireshark',
  'XAMPP',
] as const

export type ToolLogoName = (typeof TOOL_LOGO_NAMES)[number]

// Logos shown as the owner's own file, unaltered, because their terms
// forbid redrawing or recoloring (served from public/logos/). Empty for
// now: every tool on the wall uses its Simple Icons path.
export const TOOL_LOGO_FILES: Record<string, string> = {}
