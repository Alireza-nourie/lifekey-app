import { ArrowDownTrayIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Badge, Button, Card, CardBody, CardHeader, Chip, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Input, Pagination, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tooltip } from "@heroui/react";
import React from "react";

export default function Audit() {
    const [q, setQ] = React.useState("");
    const [actor, setActor] = React.useState("");
    const [event, setEvent] = React.useState("");
    const actors = ['system', 'service:api', 'user:emma'];
    const [count, setCount] = React.useState(256);
    const apply = () => {};
    const [page, setPage] = React.useState(1);
    const pages = 4;
    const logs = [
      { time: '2026-02-28 11:00', event: 'Read', actor: 'service:api', status: 'Success' },
      { time: '2026-02-28 10:40', event: 'Rotate', actor: 'system', status: 'Success' },
      { time: '2026-02-28 09:12', event: 'Write', actor: 'user:emma', status: 'Failed' },
    ];
    const anomalies = [
      { severity: 'High', title: 'Multiple failed writes', time: '5m ago' },
      { severity: 'Medium', title: 'Unusual read volume', time: '1h ago' },
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)] min-h-full">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 grid grid-cols-1 md:grid-cols-4 gap-4">
      <Input
      aria-label="Search logs"
      placeholder="Search..."
      value={q}
      onValueChange={setQ}
      classNames={{ inputWrapper: 'input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60' }}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      />
      <Select label="Actor" labelPlacement="outside-top" selectedKeys={actor ? [actor] : []} onSelectionChange={(keys) => setActor(Array.from(keys)[0] || '')} classNames={{ trigger: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label: 'text-[var(--color-text)]' }}>
      {actors.map(a => <SelectItem key={a}>{a}</SelectItem>)}
      </Select>
      <Select label="Event" labelPlacement="outside-top" selectedKeys={event ? [event] : []} onSelectionChange={(keys) => setEvent(Array.from(keys)[0] || '')} classNames={{ trigger: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label: 'text-[var(--color-text)]' }}>
      {['Read', 'Write', 'Rotate'].map(e => <SelectItem key={e.toLowerCase()}>{e}</SelectItem>)}
      </Select>
      <div className="flex items-end gap-2">
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]" onPress={apply}>Apply</Button>
      <Chip className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)] text-xs">{count} results</Chip>
      </div>
      </CardBody>
      </Card>
      </section>
  <>
      <Card className="lg:col-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 flex items-center justify-between">
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Logs</h3>
      </CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Audit logs" className="bg-transparent">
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
      <div className="flex items-center justify-between p-4">
      <span className="text-[var(--color-text)] text-sm">Page {page} of {pages}</span>
      <Pagination total={pages} page={page} onChange={setPage} className="text-[var(--color-text)]" />
      </div>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 flex items-center justify-between">
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Anomalies</h3>
      <Badge content={anomalies.length} color="danger">
      <div className="w-2 h-2" />
      </Badge>
      </CardHeader>
      <CardBody className="p-5 flex flex-col gap-3">
      {anomalies.map((a, i) => (
      <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <span className="text-[var(--color-accent)] text-xs font-semibold px-2 py-1 rounded-full bg-[var(--color-accent)]/15">{a.severity}</span>
      <div className="flex-1">
      <p className="text-[var(--color-text)] text-sm font-medium">{a.title}</p>
      <p className="text-[var(--color-text)]/80 text-xs">{a.time}</p>
      </div>
      <Button size="sm" variant="light" className="rounded-full text-[var(--color-text)]">Investigate</Button>
      </div>
      ))}
      </CardBody>
      </Card>
      </>
  <section>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 flex items-center justify-between">
      <div>
      <p className="text-[var(--color-text)] text-sm font-medium">Export logs</p>
      <p className="text-[var(--color-text)]/80 text-xs">Choose a format to download the current view</p>
      </div>
      <Dropdown>
      <DropdownTrigger>
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">
      <ArrowDownTrayIcon className="w-4 h-4 mr-2 text-[var(--color-text)]" />
      Export
      </Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Export formats" classNames={{ base: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl' }}>
      <DropdownItem key="csv">CSV</DropdownItem>
      <DropdownItem key="json">JSON</DropdownItem>
      <DropdownItem key="pdf">PDF</DropdownItem>
      </DropdownMenu>
      </Dropdown>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
