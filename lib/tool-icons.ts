import {
  siArduino,
  siBootstrap,
  siBurpsuite,
  siCpanel,
  siExpress,
  siFlask,
  siFlutter,
  siGit,
  siGithub,
  siGooglegemini,
  siJavascript,
  siKeras,
  siLinux,
  siMetasploit,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siNumpy,
  siOpencv,
  siPandas,
  siPhp,
  siPython,
  siReact,
  siScikitlearn,
  siStreamlit,
  siTailwindcss,
  siTensorflow,
  siTypescript,
  siVercel,
  siWireshark,
  siXampp,
  type SimpleIcon,
} from 'simple-icons'
import type { ToolLogoName } from '@/lib/tool-logo-names'

// Brand marks for the Skills & Tools wall, from Simple Icons 16 (CC0 as a
// project; each mark stays its owner's trademark). Named imports only, so
// the build keeps just these paths. Loaded on demand by components/
// Skills.tsx, keyed by lib/tool-logo-names.ts.
//
// A tool with no logo we may use (Nmap, VS Code, HTML/CSS, Vite, SQL) is
// left off the wall and shown in the About tools marquee instead
// (content.featuredTools; never drawn or invented). Marks with attribution
// licenses are credited on /credits, linked from the footer (Git CC BY 3.0,
// Tux CC BY-SA 3.0, the Python logo trademark; app/credits/page.tsx, copy
// in content.credits).
export const TOOL_ICONS: Record<ToolLogoName, SimpleIcon> = {
  Arduino: siArduino,
  Bootstrap: siBootstrap,
  'Burp Suite': siBurpsuite,
  cPanel: siCpanel,
  Express: siExpress,
  Flask: siFlask,
  Flutter: siFlutter,
  Git: siGit,
  GitHub: siGithub,
  'Google Gemini': siGooglegemini,
  JavaScript: siJavascript,
  Keras: siKeras,
  Linux: siLinux,
  Metasploit: siMetasploit,
  MongoDB: siMongodb,
  MySQL: siMysql,
  'Next.js': siNextdotjs,
  'Node.js': siNodedotjs,
  NumPy: siNumpy,
  OpenCV: siOpencv,
  Pandas: siPandas,
  PHP: siPhp,
  Python: siPython,
  React: siReact,
  'scikit-learn': siScikitlearn,
  Streamlit: siStreamlit,
  'Tailwind CSS': siTailwindcss,
  TensorFlow: siTensorflow,
  TypeScript: siTypescript,
  Vercel: siVercel,
  Wireshark: siWireshark,
  XAMPP: siXampp,
}
