import { MagnifyingGlassIcon, PencilIcon, PlusIcon, TrashIcon } from "@heroicons/react/24/outline";
import { Breadcrumbs, Button, Card, CardBody, CardHeader, Chip, Input, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React from "react";

export default function Categories() {
    const [search, setSearch] = React.useState("");
    const categories = [
      { name: 'Infrastructure', count: 42 },
      { name: 'Payments', count: 21 },
      { name: 'Analytics', count: 15 },
    ];
    const tags = ['prod', 'staging', 'internal', 'external', 'cron', 'etl', 'billing', 'auth'];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)] min-h-full">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <Breadcrumbs>
      <span className="text-[var(--color-text)] text-sm">Home</span>
      <span className="text-[var(--color-text)] text-sm">Categories</span>
      </Breadcrumbs>
      <div className="flex items-center gap-3 w-full md:w-auto">
      <Input
      aria-label="Search categories"
      placeholder="Search..."
      value={search}
      onValueChange={setSearch}
      classNames={{ inputWrapper: 'input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60' }}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      />
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">
      <PlusIcon className="w-4 h-4 mr-2 text-[var(--color-text)]" />
      Add
      </Button>
      </div>
      </section>
  <>
      <Card className="lg:col-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 flex items-center justify-between">
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Categories</h3>
      </CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Categories table" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">NAME</TableColumn>
      <TableColumn className="text-[var(--color-text)]">COUNT</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {categories.map((c) => (
      <TableRow key={c.name}>
      <TableCell className="text-[var(--color-text)] text-sm">{c.name}</TableCell>
      <TableCell className="text-[var(--color-text)] text-sm">{c.count}</TableCell>
      <TableCell>
      <div className="flex items-center gap-2">
      <Button isIconOnly size="sm" variant="light" className="rounded-xl"><PencilIcon className="w-4 h-4 text-[var(--color-text)]" /></Button>
      <Button isIconOnly size="sm" variant="light" className="rounded-xl"><TrashIcon className="w-4 h-4 text-[var(--color-text)]" /></Button>
      </div>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Tags Cloud</h3>
      </CardHeader>
      <CardBody className="p-5 flex flex-wrap gap-2">
      {tags.map((t, i) => (
      <Chip key={i} className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)] text-xs">{t}</Chip>
      ))}
      </CardBody>
      </Card>
      </>
      </div>
    </div>
  );
}
