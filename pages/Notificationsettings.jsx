import { Button, Card, CardBody, CardHeader, Chip, Select, SelectItem, Switch } from "@heroui/react";
import React from "react";

export default function Notificationsettings() {
    const [email, setEmail] = React.useState(true);
    const [push, setPush] = React.useState(false);
    const [severity, setSeverity] = React.useState('medium');
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)] min-h-full">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl max-w-2xl">
      <CardHeader className="p-5">
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Notification Preferences</h3>
      </CardHeader>
      <CardBody className="p-5 space-y-4">
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)] text-sm">Email alerts</span>
      <Switch isSelected={email} onValueChange={setEmail} />
      </div>
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)] text-sm">Push notifications</span>
      <Switch isSelected={push} onValueChange={setPush} />
      </div>
      <Select label="Anomaly severity" labelPlacement="outside-top" selectedKeys={severity ? [severity] : []} onSelectionChange={(keys) => setSeverity(Array.from(keys)[0] || '')} classNames={{ trigger: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label: 'text-[var(--color-text)]' }}>
      <SelectItem key="all">All</SelectItem>
      <SelectItem key="high">High only</SelectItem>
      <SelectItem key="medium">Medium and High</SelectItem>
      </Select>
      <div className="pt-2 flex items-center gap-3">
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Save</Button>
      <Chip className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)] text-xs">Saved</Chip>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
