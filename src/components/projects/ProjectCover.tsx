import {
  ArrowRight,
  Activity,
  FileInput,
  Search,
  BrainCircuit,
  Package,
  CircleCheck,
  Database,
  Trees,
  ScanText,
  ScanFace,
  Car,
  CalendarCheck,
  Vote,
} from 'lucide-react';
import type { Project } from '@/lib/types';

export const covers = {
  guardiansense: {
    Icon: Activity,
    label: 'EDGE INTELLIGENCE',
    heading: 'Sense. Understand. Respond.',
    input: 'Motion signals',
    process: 'On-device inference',
    output: 'Response portals',
    detail: 'Accelerometer + gyroscope → ONNX → response portals',
  },
  'check-inn': {
    Icon: Search,
    label: 'HOTEL BOOKING',
    heading: 'Pick a stay. Book it once.',
    input: 'Hotel & dates',
    process: 'Postgres rules',
    output: 'Booking',
    detail: 'Browser → Supabase → no overlapping stays',
  },
  'disease-prediction': {
    Icon: BrainCircuit,
    label: 'CLASSIFICATION PIPELINE',
    heading: 'From symptoms to signals.',
    input: 'Selected symptoms',
    process: 'KNN · 10 neighbors',
    output: 'Predicted label',
    detail: 'Selected symptoms → KNN classifier → predicted label',
  },
  'spare-parts': {
    Icon: Package,
    label: 'INVENTORY OPERATIONS',
    heading: 'Every part. Accounted for.',
    input: 'Demo account',
    process: 'Products & suppliers',
    output: 'Stock overview',
    detail: 'Next.js → Supabase → inventory overview',
  },
  'forest-segmentation': {
    Icon: Trees,
    label: 'SEMANTIC SEGMENTATION',
    heading: 'Forest or not, pixel by pixel.',
    input: 'Aerial image',
    process: 'U-Net · ResNet50',
    output: 'Forest mask',
    detail: 'Aerial image → U-Net → forest mask',
  },
  'license-plate': {
    Icon: ScanText,
    label: 'VIDEO RECOGNITION',
    heading: 'Track it. Read it. Vote.',
    input: 'Video frames',
    process: 'Detect, track, OCR',
    output: 'Voted text',
    detail: 'YOLO → ByteTrack → Tesseract → vote',
  },
  'face-mask': {
    Icon: ScanFace,
    label: 'OBJECT DETECTION',
    heading: 'Three classes, one detector.',
    input: 'Annotated images',
    process: 'YOLOv8n training',
    output: 'Class boxes',
    detail: 'XML annotations → YOLO labels → YOLOv8n',
  },
  'vehicle-counter': {
    Icon: Car,
    label: 'BROWSER VISION',
    heading: 'Detect, follow, count.',
    input: 'Video frames',
    process: 'YOLOv8n & tracker',
    output: 'Line counts',
    detail: 'Video → ONNX Runtime Web → counts',
  },
  'health-appointments': {
    Icon: CalendarCheck,
    label: 'CLINIC BOOKING',
    heading: 'One slot, one booking.',
    input: 'Doctor & slot',
    process: 'Postgres rules',
    output: 'Appointment',
    detail: 'Browser → Supabase → one booking per slot',
  },
  'campus-polls': {
    Icon: Vote,
    label: 'CLIENT-SIDE POLLING',
    heading: 'Ask, vote, close.',
    input: 'Poll question',
    process: 'Redux store',
    output: 'Live results',
    detail: 'React → Redux Toolkit → browser storage',
  },
};

export default function ProjectCover({ project }: { project: Project }) {
  const cover = covers[project.slug as keyof typeof covers];
  const Icon = cover.Icon;
  return (
    <figure
      className={`project-cover cover-${project.slug}`}
      aria-label={`${project.title} conceptual system illustration`}
    >
      <div className="project-cover-top">
        <span>{cover.label}</span>
        <span>FIG. 01</span>
      </div>
      <div className="project-cover-symbol">
        <Icon size={52} strokeWidth={1} aria-hidden="true" />
      </div>
      <p className="project-cover-heading">{cover.heading}</p>
      <div className="project-cover-flow">
        <div>
          <span>01 / INPUT</span>
          <FileInput size={25} strokeWidth={1.3} aria-hidden="true" />
          <strong>{cover.input}</strong>
        </div>
        <ArrowRight size={18} aria-hidden="true" />
        <div>
          <span>02 / PROCESS</span>
          <Database size={25} strokeWidth={1.3} aria-hidden="true" />
          <strong>{cover.process}</strong>
        </div>
        <ArrowRight size={18} aria-hidden="true" />
        <div>
          <span>03 / OUTPUT</span>
          <CircleCheck size={25} strokeWidth={1.3} aria-hidden="true" />
          <strong>{cover.output}</strong>
        </div>
      </div>
      <figcaption>
        {cover.detail}
        <span>Conceptual system diagram</span>
      </figcaption>
    </figure>
  );
}
