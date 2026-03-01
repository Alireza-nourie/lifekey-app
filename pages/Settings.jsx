import { Cog6ToothIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, CardHeader, Chip, Select, SelectItem, Switch } from "@heroui/react";
import React from "react";
import { Link } from "react-router-dom";

export default function Settings() {
    const [email, setEmail] = React.useState(true);
    const [push, setPush] = React.useState(false);
    const [digest, setDigest] = React.useState('weekly');
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)] min-h-full">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <>
      <Card className="lg:col-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/15 flex items-center justify-center">
      <Cog6ToothIcon className="w-6 h-6 text-[var(--color-primary)]" />
      </div>
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Settings Overview</h3>
      </CardHeader>
      <CardBody className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="p-4 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <p className="text-[var(--color-text)] text-sm font-medium">Profile</p>
      <p className="text-[var(--color-text)]/80 text-xs">Manage your account details</p>
      <Link to="/settings/profile"><Button size="sm" variant="bordered" className="rounded-full mt-3 text-[var(--color-text)] border-[var(--color-text)]/30">Open</Button></Link>
      </div>
      <div className="p-4 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <p className="text-[var(--color-text)] text-sm font-medium">Security</p>
      <p className="text-[var(--color-text)]/80 text-xs">MFA, sessions, permissions</p>
      <Link to="/settings/security"><Button size="sm" variant="bordered" className="rounded-full mt-3 text-[var(--color-text)] border-[var(--color-text)]/30">Open</Button></Link>
      </div>
      <div className="p-4 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <p className="text-[var(--color-text)] text-sm font-medium">Notifications</p>
      <p className="text-[var(--color-text)]/80 text-xs">Email and push alerts</p>
      <Link to="/settings/notifications"><Button size="sm" variant="bordered" className="rounded-full mt-3 text-[var(--color-text)] border-[var(--color-text)]/30">Open</Button></Link>
      </div>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Quick Preferences</h3>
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
      <Select label="Digest frequency" labelPlacement="outside-top" selectedKeys={digest ? [digest] : []} onSelectionChange={(keys) => setDigest(Array.from(keys)[0] || '')} classNames={{ trigger: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label: 'text-[var(--color-text)]' }}>
      <SelectItem key="daily">Daily</SelectItem>
      <SelectItem key="weekly">Weekly</SelectItem>
      <SelectItem key="monthly">Monthly</SelectItem>
      </Select>
      </CardBody>
      </Card>
      </>
      </div>
    </div>
  );
}
