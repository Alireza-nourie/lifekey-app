import { Button, Card, CardBody, CardHeader, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Switch, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React from "react";

export default function Securitysettings() {
    const [mfa, setMfa] = React.useState(true);
    const [lock, setLock] = React.useState(false);
    const [open, setOpen] = React.useState(false);
    const sessions = [
      { device: 'MacBook Pro', location: 'San Francisco, US', last: '2m ago' },
      { device: 'iPhone 15', location: 'San Francisco, US', last: '1h ago' },
    ];
    const codes = ['3F7A-9KDL', 'PQ29-XS1M', 'AD93-L0PM', 'ZKQ1-7UUR', 'MNB2-44PL', 'WQ8E-1ADF'];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)] min-h-full">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <>
      <Card className="lg:col-span-1 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Security Controls</h3>
      </CardHeader>
      <CardBody className="p-5 space-y-4">
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)] text-sm">Require MFA</span>
      <Switch isSelected={mfa} onValueChange={setMfa} />
      </div>
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)] text-sm">Lock new sessions</span>
      <Switch isSelected={lock} onValueChange={setLock} />
      </div>
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => setOpen(true)}>Generate Recovery Codes</Button>
      </CardBody>
      </Card>

      <Card className="lg:col-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Active Sessions</h3>
      </CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Active sessions" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">DEVICE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">LOCATION</TableColumn>
      <TableColumn className="text-[var(--color-text)]">LAST ACTIVE</TableColumn>
      </TableHeader>
      <TableBody>
      {sessions.map((s, i) => (
      <TableRow key={i}>
      <TableCell className="text-[var(--color-text)] text-sm">{s.device}</TableCell>
      <TableCell className="text-[var(--color-text)] text-sm">{s.location}</TableCell>
      <TableCell className="text-[var(--color-text)] text-sm">{s.last}</TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardBody>
      </Card>

      <Modal isOpen={open} onClose={() => setOpen(false)} classNames={{ base: "bg-[var(--color-background)] text-[var(--color-text)] rounded-2xl", backdrop: "bg-[var(--color-background)]/60" }}>
      <ModalContent>
      <ModalHeader>Recovery Codes</ModalHeader>
      <ModalBody>
      <p className="text-[var(--color-text)] text-sm">Store these codes in a safe place. Each can be used once.</p>
      <div className="grid grid-cols-2 gap-2 mt-2">
      {codes.map((c, i) => (
      <div key={i} className="p-2 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)] text-sm">{c}</div>
      ))}
      </div>
      </ModalBody>
      <ModalFooter>
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => setOpen(false)}>Done</Button>
      </ModalFooter>
      </ModalContent>
      </Modal>
      </>
      </div>
    </div>
  );
}
