import { MagnifyingGlassIcon, PencilIcon, PlusIcon, StarIcon, TrashIcon } from "@heroicons/react/24/outline";
import { Breadcrumbs, Button, Card, CardBody, CardHeader, Checkbox, Chip, Input, Pagination, Progress, Select, SelectItem, Tab, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tabs, Tooltip } from "@heroui/react";
import React from "react";
import { Link } from "react-router-dom";

export default function Keys() {
    const [search, setSearch] = React.useState("");
    const [selectedCategory, setSelectedCategory] = React.useState("");
    const [tab, setTab] = React.useState("all");
    const categories = [
      { key: "infrastructure", label: "Infrastructure" },
      { key: "payments", label: "Payments" },
      { key: "analytics", label: "Analytics" },
    ];
    const filteredCount = 128;
    const clearFilters = () => { setSearch(""); setSelectedCategory(""); setTab("all"); };
    const [page, setPage] = React.useState(1);
    const totalPages = 5;
    const [selected, setSelected] = React.useState(new Set());
    const rows = [
      { id: 1, name: "Stripe Prod Key", category: "Payments", status: "Healthy", lastRotation: "14d ago" },
      { id: 2, name: "AWS S3 Backup", category: "Infrastructure", status: "Attention", lastRotation: "45d ago" },
      { id: 3, name: "Segment Ingest", category: "Analytics", status: "Healthy", lastRotation: "7d ago" },
    ];
    function toggleRow(id, isSelected) {
      setSelected(prev => {
        const next = new Set(prev);
        if (isSelected) next.add(id); else next.delete(id);
        return next;
      });
    }
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)] min-h-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <Breadcrumbs className="text-[var(--color-text)]">
      <span className="text-[var(--color-text)] text-sm">Home</span>
      <span className="text-[var(--color-text)] text-sm">Keys</span>
      </Breadcrumbs>
      <Link to="/keys/add">
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">
      <PlusIcon className="w-4 h-4 mr-2 text-[var(--color-text)]" />
      <span className="text-[var(--color-text)] text-sm">Add Key</span>
      </Button>
      </Link>
      </div>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
      <Input
      aria-label="Search keys"
      placeholder="Search keys..."
      value={search}
      onValueChange={setSearch}
      classNames={{
      inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60"
      }}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      />
      <Select 
      aria-label="Filter by category" 
      labelPlacement="outside-top"
      label="Category"
      selectedKeys={selectedCategory ? [selectedCategory] : []}
      onSelectionChange={(keys) => setSelectedCategory(Array.from(keys)[0] || "")}
      classNames={{
      trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12",
      popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl",
      label: "text-[var(--color-text)]"
      }}
      >
      {categories.map((c) => (
      <SelectItem key={c.key}>{c.label}</SelectItem>
      ))}
      </Select>
      <div className="flex items-center gap-2">
      <Chip className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)] text-xs">{filteredCount} filtered</Chip>
      <Button variant="bordered" className="rounded-full text-[var(--color-text)] border-[var(--color-text)]/30" onPress={clearFilters}>Clear</Button>
      </div>
      </div>
      <div className="mt-4">
      <Tabs
      selectedKey={tab}
      onSelectionChange={setTab}
      classNames={{
      tabList: "bg-[var(--color-surface)]/70 rounded-xl p-1",
      cursor: "bg-[var(--color-primary)] rounded-lg",
      tab: "rounded-lg text-[var(--color-text)]",
      tabContent: "group-data-[selected=true]:text-[var(--color-text)]"
      }}
      >
      <Tab key="all" title="All" />
      <Tab key="favorites" title="Favorites" />
      <Tab key="rotations" title="Needs Rotation" />
      </Tabs>
      </div>
      </section>
  <section className="mt-2">
      <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-2">
      <Button size="sm" variant="bordered" className="rounded-full text-[var(--color-text)] border-[var(--color-text)]/30">Bulk Rotate</Button>
      <Button size="sm" variant="bordered" className="rounded-full text-[var(--color-text)] border-[var(--color-text)]/30">Export</Button>
      </div>
      <div className="flex items-center gap-2">
      <StarIcon className="w-4 h-4 text-[var(--color-text)]" />
      <span className="text-[var(--color-text)] text-sm">Favorites quick view</span>
      </div>
      </div>
      <Table aria-label="Keys table" selectionMode="multiple" className="bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)]">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">NAME</TableColumn>
      <TableColumn className="text-[var(--color-text)]">CATEGORY</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)]">LAST ROTATION</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {rows.map((row) => (
      <TableRow key={row.id}>
      <TableCell className="text-[var(--color-text)]">
      <div className="flex items-center gap-3">
      <Checkbox isSelected={selected.has(row.id)} onValueChange={(v) => toggleRow(row.id, v)} />
      <span className="text-[var(--color-text)] text-sm font-medium">{row.name}</span>
      </div>
      </TableCell>
      <TableCell className="text-[var(--color-text)] text-sm">{row.category}</TableCell>
      <TableCell>
      <Chip className={`rounded-full text-xs ${row.status === 'Healthy' ? 'bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]' : 'bg-[var(--color-accent)]/15 text-[var(--color-accent)]'}`}>{row.status}</Chip>
      </TableCell>
      <TableCell className="text-[var(--color-text)] text-sm">{row.lastRotation}</TableCell>
      <TableCell>
      <div className="flex items-center gap-2">
      <Tooltip content={<span className="text-[var(--color-text)] text-xs">Edit</span>}>
      <Button isIconOnly size="sm" variant="light" className="rounded-xl hover:bg-[var(--color-primary)]/10">
      <PencilIcon className="w-4 h-4 text-[var(--color-text)]" />
      </Button>
      </Tooltip>
      <Tooltip content={<span className="text-[var(--color-text)] text-xs">Delete</span>}>
      <Button isIconOnly size="sm" variant="light" className="rounded-xl hover:bg-[var(--color-accent)]/10">
      <TrashIcon className="w-4 h-4 text-[var(--color-text)]" />
      </Button>
      </Tooltip>
      </div>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      <div className="flex items-center justify-between mt-4">
      <span className="text-[var(--color-text)] text-sm">Page {page} of {totalPages}</span>
      <Pagination total={totalPages} page={page} onChange={setPage} className="text-[var(--color-text)]" />
      </div>
      </section>
  <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {[
      { label: 'Rotation Health', value: 86, colorVar: 'var(--color-secondary)' },
      { label: 'Anomaly Risk', value: 22, colorVar: 'var(--color-accent)' },
      { label: 'Coverage', value: 94, colorVar: 'var(--color-primary)' }
      ].map((m, i) => (
      <Card key={i} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 flex items-center justify-between">
      <h4 className="text-[var(--color-text)] text-base font-semibold">{m.label}</h4>
      <Chip className="rounded-full bg-[var(--color-background)] text-[var(--color-text)] text-xs">{m.value}%</Chip>
      </CardHeader>
      <CardBody className="px-5 pb-5">
      <Progress 
      aria-label={m.label}
      value={m.value}
      classNames={{ indicator: `bg-[${m.colorVar}] rounded-lg`, track: 'bg-[var(--color-border)] rounded-lg' }}
      />
      </CardBody>
      </Card>
      ))}
      </section>
      </div>
    </div>
  );
}
