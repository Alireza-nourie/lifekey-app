import { MagnifyingGlassIcon, PencilIcon, TrashIcon } from "@heroicons/react/24/outline";
import { Accordion, AccordionItem, Breadcrumbs, Button, Card, CardBody, CardHeader, Chip, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Pagination, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React from "react";
import { Link, useParams } from "react-router-dom";

export default function Keydetail() {
    const { id } = useParams();
    const [q, setQ] = React.useState("");
    const [type, setType] = React.useState("");
    const [status, setStatus] = React.useState("");
    const [page, setPage] = React.useState(1);
    const pages = 3;
    const logs = [
      { time: '2026-02-28 10:21', event: 'Rotate', actor: 'system', status: 'Success' },
      { time: '2026-02-27 08:14', event: 'Read', actor: 'service:api', status: 'Success' },
      { time: '2026-02-26 17:03', event: 'Write', actor: 'user:emma', status: 'Failed' },
    ];
    const [open, setOpen] = React.useState(false);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)] min-h-full">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="flex items-center justify-between">
      <div>
      <Breadcrumbs>
      <span className="text-[var(--color-text)] text-sm">Keys</span>
      <span className="text-[var(--color-text)] text-sm">Detail</span>
      </Breadcrumbs>
      <h2 className="text-[var(--color-text)] text-2xl font-bold mt-2">{`Key #${id}`}</h2>
      <div className="mt-2 flex items-center gap-2">
      <Chip className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)] text-xs">Healthy</Chip>
      <Chip className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)] text-xs">Payments</Chip>
      </div>
      </div>
      <Link to="/keys/edit">
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">
      <PencilIcon className="w-4 h-4 mr-2 text-[var(--color-text)]" />
      Edit
      </Button>
      </Link>
      </section>
  <>
      <Card className="lg:col-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Metadata</h3>
      </CardHeader>
      <CardBody className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
      {[
      { label: 'Owner', value: 'engineering@lifekey.app' },
      { label: 'Created', value: '2026-02-10' },
      { label: 'Last Rotated', value: '2026-02-24' },
      { label: 'Environment', value: 'Production' },
      ].map((m, i) => (
      <div key={i} className="p-4 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <p className="text-[var(--color-text)]/80 text-xs">{m.label}</p>
      <p className="text-[var(--color-text)] text-sm font-medium">{m.value}</p>
      </div>
      ))}
      <div className="col-span-full flex items-center gap-2">
      <Chip className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)] text-xs">PCI</Chip>
      <Chip className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)] text-xs">HIPAA</Chip>
      </div>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Encryption Layers</h3>
      </CardHeader>
      <CardBody className="p-5">
      <Accordion>
      {[
      { key: 'l1', title: 'L1 - Application AES-256', content: 'Application-level encryption with rotating keys.' },
      { key: 'l2', title: 'L2 - Hardware Security Module', content: 'Secure enclave backed by HSM for key material.' },
      { key: 'l3', title: 'L3 - Cloud KMS Envelope', content: 'Envelope encryption using Cloud KMS master keys.' }
      ].map((a) => (
      <AccordionItem key={a.key} title={a.title} className="text-[var(--color-text)]">
      <p className="text-[var(--color-text)] text-sm">{a.content}</p>
      </AccordionItem>
      ))}
      </Accordion>
      </CardBody>
      </Card>
      </>
  <section className="mt-2">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
      <Input
      aria-label="Filter logs"
      placeholder="Search logs..."
      value={q}
      onValueChange={setQ}
      classNames={{ inputWrapper: 'input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60' }}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      />
      <Select label="Event Type" labelPlacement="outside-top" selectedKeys={type ? [type] : []} onSelectionChange={(keys) => setType(Array.from(keys)[0] || '')} classNames={{ trigger: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label: 'text-[var(--color-text)]' }}>
      <SelectItem key="read">Read</SelectItem>
      <SelectItem key="write">Write</SelectItem>
      <SelectItem key="rotate">Rotate</SelectItem>
      </Select>
      <Select label="Status" labelPlacement="outside-top" selectedKeys={status ? [status] : []} onSelectionChange={(keys) => setStatus(Array.from(keys)[0] || '')} classNames={{ trigger: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label: 'text-[var(--color-text)]' }}>
      <SelectItem key="success">Success</SelectItem>
      <SelectItem key="failed">Failed</SelectItem>
      </Select>
      </div>
      <Table aria-label="Activity logs" className="bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)]">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">TIME</TableColumn>
      <TableColumn className="text-[var(--color-text)]">EVENT</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTOR</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      </TableHeader>
      <TableBody>
      {logs.map((l, i) => (
      <TableRow key={i}>
      <TableCell className="text-[var(--color-text)] text-sm">{l.time}</TableCell>
      <TableCell className="text-[var(--color-text)] text-sm">{l.event}</TableCell>
      <TableCell className="text-[var(--color-text)] text-sm">{l.actor}</TableCell>
      <TableCell className="text-[var(--color-text)] text-sm">{l.status}</TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      <div className="flex items-center justify-between mt-4">
      <span className="text-[var(--color-text)] text-sm">Page {page} of {pages}</span>
      <Pagination total={pages} page={page} onChange={setPage} className="text-[var(--color-text)]" />
      </div>
      </section>
  <section className="mt-2">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <h4 className="text-[var(--color-text)] text-base font-semibold">Danger Zone</h4>
      </CardHeader>
      <CardBody className="p-5 flex items-center justify-between">
      <div>
      <p className="text-[var(--color-text)] text-sm font-medium">Delete this key</p>
      <p className="text-[var(--color-text)]/80 text-xs">This action is irreversible. Make sure no systems depend on it.</p>
      </div>
      <Button className="rounded-full bg-[var(--color-accent)] text-[var(--color-text)]" onPress={() => setOpen(true)}>
      <TrashIcon className="w-4 h-4 mr-2 text-[var(--color-text)]" />
      Delete Key
      </Button>
      </CardBody>
      </Card>

      <Modal isOpen={open} onClose={() => setOpen(false)} classNames={{ base: "bg-[var(--color-background)] text-[var(--color-text)] rounded-2xl", backdrop: "bg-[var(--color-background)]/60" }}>
      <ModalContent>
      <ModalHeader>Confirm deletion</ModalHeader>
      <ModalBody>
      <p className="text-[var(--color-text)] text-sm">Are you sure you want to permanently delete this key?</p>
      </ModalBody>
      <ModalFooter>
      <Button variant="light" className="rounded-full text-[var(--color-text)]" onPress={() => setOpen(false)}>Cancel</Button>
      <Button className="rounded-full bg-[var(--color-accent)] text-[var(--color-text)]" onPress={() => setOpen(false)}>Delete</Button>
      </ModalFooter>
      </ModalContent>
      </Modal>
      </section>
      </div>
    </div>
  );
}
