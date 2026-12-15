import { FiTool } from 'react-icons/fi'
import {
  SiAdobeillustrator,
  SiAdobephotoshop,
  SiAdobexd,
  SiCloudinary,
  SiCss3,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiReact,
  SiShadcnui,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from 'react-icons/si'
import { TbApi } from 'react-icons/tb'
import { VscVscode } from 'react-icons/vsc'

// Icon for every tool or technology that has one. Any skill, tool or project
// technology whose name matches a key here is shown with its icon.
//
// To add one: import the icon from react-icons (browse https://react-icons.github.io/react-icons,
// brand logos are in the "Simple Icons" set) and add a line below. `color` is the
// brand colour; icons sit on a white tile, so dark brand colours stay visible.
// JavaScript and React use slightly darker shades of their brand colours,
// because the standard yellow and cyan are too faint on white.
// Names without an entry are shown as text only.
export const toolIcons = {
  Figma: { icon: SiFigma, color: '#F24E1E' },
  'Adobe XD': { icon: SiAdobexd, color: '#FF61F6' },
  Illustrator: { icon: SiAdobeillustrator, color: '#FF9A00' },
  Photoshop: { icon: SiAdobephotoshop, color: '#31A8FF' },

  HTML5: { icon: SiHtml5, color: '#E34F26' },
  CSS3: { icon: SiCss3, color: '#1572B6' },
  JavaScript: { icon: SiJavascript, color: '#E5C700' },
  TypeScript: { icon: SiTypescript, color: '#3178C6' },
  'React.js': { icon: SiReact, color: '#087EA4' },
  'Next.js': { icon: SiNextdotjs, color: '#000000' },
  'Tailwind CSS': { icon: SiTailwindcss, color: '#06B6D4' },
  'shadcn/ui': { icon: SiShadcnui, color: '#000000' },

  'Node.js': { icon: SiNodedotjs, color: '#5FA04E' },
  'REST APIs': { icon: TbApi, color: '#0F0F13' },
  MongoDB: { icon: SiMongodb, color: '#47A248' },

  'OpenAI Codex': { icon: SiOpenai, color: '#000000' },
  // No official icon is available for Google Antigravity; a neutral tool icon is used.
  'Google Antigravity': { icon: FiTool, color: '#5D5C66' },
  'VS Code': { icon: VscVscode, color: '#007ACC' },
  Git: { icon: SiGit, color: '#F05032' },
  GitHub: { icon: SiGithub, color: '#181717' },
  Vercel: { icon: SiVercel, color: '#000000' },
  Cloudinary: { icon: SiCloudinary, color: '#3448C5' },
}

// Logos in the "Design tools" row under the skill cards.
// Source: "Design tools" in public/resume/jothi-prakash-cv.pdf.
export const designTools = ['Figma', 'Adobe XD', 'Illustrator', 'Photoshop']
