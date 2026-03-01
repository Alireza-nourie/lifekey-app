import { Accordion, AccordionItem, Button, Card, CardBody, CardHeader, Chip, Listbox, ListboxItem, Switch } from "@heroui/react";
import React from "react";

export default function Managecategories() {
    const available = ['prod', 'staging', 'etl', 'billing', 'auth'];
    const [availableSel, setAvailableSel] = React.useState([]);
    const [selected, setSelected] = React.useState(['prod']);
    const assign = () => {
      setSelected(prev => Array.from(new Set([...prev, ...availableSel])));
      setAvailableSel([]);
    };
    const rules = [
      { key: 'auto-tag', title: 'Auto-tag by pattern', desc: 'Tag keys automatically based on naming patterns.' },
      { key: 'rotate-90', title: 'Rotate every 90 days', desc: 'Ensure keys are rotated every 90 days.' }
    ];
    const [enabled, setEnabled] = React.useState({ 'auto-tag': true, 'rotate-90': false });
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)] min-h-full">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 flex items-center justify-between">
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Category Manager</h3>
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]" onPress={assign}>Assign</Button>
      </CardHeader>
      <CardBody className="p-5 grid grid-cols-2 gap-4">
      <div>
      <p className="text-[var(--color-text)] text-sm font-medium mb-2">Available Tags</p>
      <Listbox aria-label="Available tags" selectionMode="multiple" selectedKeys={new Set(availableSel)} onSelectionChange={(keys) => setAvailableSel(Array.from(keys))} className="gap-2">
      {available.map((t) => (
      <ListboxItem key={t} className="rounded-xl">
      <Chip className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)] text-xs">{t}</Chip>
      </ListboxItem>
      ))}
      </Listbox>
      </div>
      <div>
      <p className="text-[var(--color-text)] text-sm font-medium mb-2">Selected Tags</p>
      <Listbox aria-label="Selected tags" selectionMode="multiple" selectedKeys={new Set(selected)} onSelectionChange={(keys) => setSelected(Array.from(keys))} className="gap-2">
      {selected.map((t) => (
      <ListboxItem key={t} className="rounded-xl">
      <Chip className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)] text-xs">{t}</Chip>
      </ListboxItem>
      ))}
      </Listbox>
      </div>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Automation Rules</h3>
      </CardHeader>
      <CardBody className="p-5">
      <Accordion>
      {rules.map((r) => (
      <AccordionItem key={r.key} title={r.title} className="text-[var(--color-text)]">
      <div className="flex items-center justify-between">
      <p className="text-[var(--color-text)] text-sm">{r.desc}</p>
      <Switch isSelected={enabled[r.key]} onValueChange={(v) => setEnabled(prev => ({...prev, [r.key]: v}))} />
      </div>
      </AccordionItem>
      ))}
      </Accordion>
      </CardBody>
      </Card>
      </>
      </div>
    </div>
  );
}
