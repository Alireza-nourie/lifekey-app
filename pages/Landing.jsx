import { AdjustmentsHorizontalIcon, ArrowRightIcon, BoltIcon, ExclamationTriangleIcon, LockClosedIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";
import { Badge, Button, Card, CardBody, CardHeader, Chip } from "@heroui/react";
import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)] min-h-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="relative rounded-2xl overflow-hidden bg-[var(--color-background)]">
      <div className="absolute inset-0 bg-[var(--color-background)]" />
      <div className="relative z-10 py-16 md:py-20 px-6 sm:px-10 lg:px-16 bg-gradient-to-br from-[var(--color-primary)]/25 to-[var(--color-secondary)]/20">
      <div className="max-w-5xl mx-auto text-center space-y-6">
      <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 bg-[var(--color-primary)]/15 border border-[var(--color-primary)]/30">
      <ShieldCheckIcon className="w-4 h-4 text-[var(--color-primary)]" />
      <span className="text-[var(--color-text)] text-xs">End-to-end encrypted</span>
      </div>
      <h1 className="text-[var(--color-text)] text-4xl md:text-5xl font-extrabold tracking-tight">Your keys, secured and organized</h1>
      <p className="text-[var(--color-text)]/85 text-sm md:text-base max-w-2xl mx-auto">LifeKey keeps API keys, credentials, and secrets safe with layered encryption, categories, and real-time anomaly detection.</p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
      <Link to="/keys/add">
      <Button size="md" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] px-6 py-2 hover:opacity-90 transition-all">
      <span className="text-[var(--color-text)] text-sm font-semibold">Create a new key</span>
      <ArrowRightIcon className="w-4 h-4 ml-2 text-[var(--color-text)]" />
      </Button>
      </Link>
      <Link to="/keys">
      <Button size="md" variant="bordered" className="rounded-full border-[var(--color-text)]/40 text-[var(--color-text)] px-6 py-2 hover:bg-[var(--color-surface)]/40">
      <span className="text-[var(--color-text)] text-sm font-semibold">Browse keys</span>
      </Button>
      </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-4 flex items-center justify-between">
      <div className="flex flex-col">
      <span className="text-[var(--color-text)] text-xs">Active Keys</span>
      <span className="text-[var(--color-text)] text-xl font-bold">128</span>
      </div>
      <Chip className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)] text-xs">+8%</Chip>
      </CardBody>
      </Card>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-4 flex items-center justify-between">
      <div className="flex flex-col">
      <span className="text-[var(--color-text)] text-xs">Anomalies</span>
      <span className="text-[var(--color-text)] text-xl font-bold">3</span>
      </div>
      <Chip className="rounded-full bg-[var(--color-accent)]/15 text-[var(--color-accent)] text-xs">New</Chip>
      </CardBody>
      </Card>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-4 flex items-center justify-between">
      <div className="flex flex-col">
      <span className="text-[var(--color-text)] text-xs">Rotation Health</span>
      <span className="text-[var(--color-text)] text-xl font-bold">92%</span>
      </div>
      <Chip className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)] text-xs">Good</Chip>
      </CardBody>
      </Card>
      </div>
      </div>
      </div>
      </section>
  <>
      <Card className="lg:col-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl shadow-primary">
      <CardHeader className="flex items-center justify-between p-5">
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Stats Overview</h3>
      <Chip className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)] text-xs">Live</Chip>
      </CardHeader>
      <CardBody className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
      {[
      { label: 'Total Keys', value: '342' },
      { label: 'Teams', value: '12' },
      { label: 'Categories', value: '18' }
      ].map((s, i) => (
      <div key={i} className="p-4 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <p className="text-[var(--color-text)]/80 text-xs">{s.label}</p>
      <p className="text-[var(--color-text)] text-2xl font-bold">{s.value}</p>
      </div>
      ))}
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="flex items-center justify-between p-5">
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Risk & Alerts</h3>
      <Chip className="rounded-full bg-[var(--color-accent)]/15 text-[var(--color-accent)] text-xs">3 Open</Chip>
      </CardHeader>
      <CardBody className="p-5 flex flex-col gap-3">
      {["Suspicious access from unknown IP", "Rotation overdue: Prod Stripe Key", "Excessive reads on S3 key"].map((a, idx) => (
      <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <ExclamationTriangleIcon className="w-5 h-5 text-[var(--color-accent)]" />
      <p className="text-[var(--color-text)] text-sm flex-1">{a}</p>
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">View</Button>
      </div>
      ))}
      </CardBody>
      </Card>
      </>
  <>
      {[
      { icon: LockClosedIcon, title: "Layered Encryption", desc: "Defense-in-depth with multiple encryption layers and hardware-backed keys.", tag: "Secure" },
      { icon: AdjustmentsHorizontalIcon, title: "Smart Organization", desc: "Categories, tags, and automation rules keep everything tidy.", tag: "Organized" },
      { icon: BoltIcon, title: "Instant Insights", desc: "Real-time anomaly detection highlights what's important.", tag: "Insightful" }
      ].map((f, i) => (
      <Card key={i} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl hover:shadow-primary transition-all">
      <CardHeader className="p-5 flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/15 flex items-center justify-center">
      <f.icon className="w-6 h-6 text-[var(--color-primary)]" />
      </div>
      <div className="flex items-center gap-2">
      <h4 className="text-[var(--color-text)] font-semibold text-base">{f.title}</h4>
      <Chip className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)] text-xs">{f.tag}</Chip>
      </div>
      </CardHeader>
      <CardBody className="p-5">
      <p className="text-[var(--color-text)]/85 text-sm">{f.desc}</p>
      <div className="pt-4">
      <Button size="sm" variant="bordered" className="rounded-full text-[var(--color-text)] border-[var(--color-text)]/30">Learn more</Button>
      </div>
      </CardBody>
      </Card>
      ))}
      </>
  <section className="mt-2">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6 md:p-8 flex flex-col items-center text-center gap-4">
      <h3 className="text-[var(--color-text)] text-xl font-semibold">Ready to secure your keys?</h3>
      <p className="text-[var(--color-text)]/85 text-sm max-w-2xl">Start by adding your first key and organizing it into categories. You can configure rotation and alerts later in Settings.</p>
      <Link to="/keys/add">
      <Button size="md" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] px-6">Add a Key</Button>
      </Link>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
