import { newId } from '../domain/ids.ts'
import type { Resume } from '../domain/resume.ts'

export const SEED_RESUME: Resume = {
  identity: {
    name: 'Jonah Hale',
    title: 'Kitchen designer & millworker',
    location: 'Portland, Oregon',
    email: 'jonah@haleandgrain.example',
    phone: '503-555-0142',
  },
  summary:
    'I draw kitchens that survive real cooking. Ten years of millwork shops, three years of sitting at the client table, and a stubborn respect for grain direction. White oak, quiet hardware, and drawings that a shop can actually build.',
  experience: [
    {
      id: newId('job'),
      company: 'Hale & Grain Studio',
      role: 'Principal designer',
      start: '2021',
      end: 'Present',
      bullets: [
        'Run a four-person studio for residential kitchens and built-ins across the Willamette Valley.',
        'Translate site measures into shop drawings, finish schedules, and install sequencing.',
        'Keep clients in the room for material choices so the oak on the island matches the floor they already live with.',
      ],
    },
    {
      id: newId('job'),
      company: 'Whitlock Cabinets',
      role: 'Design lead',
      start: '2016',
      end: '2021',
      bullets: [
        'Led custom casework for restaurants and homes; typical job ran 18 to 40 cabinets.',
        'Rewrote the quoting sheet so estimators could price inset doors without calling the shop twice.',
      ],
    },
    {
      id: newId('job'),
      company: 'North Yard Joinery',
      role: 'Apprentice',
      start: '2013',
      end: '2016',
      bullets: [
        'Learned mortise work, finishing, and how to admit a mistake before the glue sets.',
      ],
    },
  ],
  education: [
    {
      id: newId('edu'),
      school: 'Oregon College of Art and Craft',
      credential: 'BFA, Furniture',
      year: '2013',
    },
  ],
  skills: [
    'Shop drawings',
    'White oak',
    'Client walkthroughs',
    'AutoCAD',
    'SketchUp',
    'Finish schedules',
    'Inset cabinetry',
  ],
}
