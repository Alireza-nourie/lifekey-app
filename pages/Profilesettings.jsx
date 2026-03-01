import { Avatar, Button, Card, CardBody, CardHeader, Input, Select, SelectItem } from "@heroui/react";
import React from "react";

export default function Profilesettings() {
    const [name, setName] = React.useState('Emma Li');
    const [email, setEmail] = React.useState('emma@example.com');
    const [tz, setTz] = React.useState('UTC');
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)] min-h-full">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl max-w-2xl">
      <CardHeader className="p-5 flex items-center gap-3">
      <Avatar name="EL" className="w-10 h-10" />
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Profile</h3>
      </CardHeader>
      <CardBody className="p-5 space-y-4">
      <Input label="Full Name" labelPlacement="outside-top" value={name} onValueChange={setName} classNames={{ inputWrapper: 'input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label: 'text-[var(--color-text)]', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60' }} />
      <Input label="Email" labelPlacement="outside-top" type="email" value={email} onValueChange={setEmail} classNames={{ inputWrapper: 'input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label: 'text-[var(--color-text)]', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60' }} />
      <Select label="Time Zone" labelPlacement="outside-top" selectedKeys={tz ? [tz] : []} onSelectionChange={(keys) => setTz(Array.from(keys)[0] || '')} classNames={{ trigger: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label: 'text-[var(--color-text)]' }}>
      {['UTC', 'PST', 'EST', 'CET'].map(z => <SelectItem key={z}>{z}</SelectItem>)}
      </Select>
      <div className="pt-2 flex items-center gap-3">
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Save</Button>
      <Button variant="bordered" className="rounded-full text-[var(--color-text)] border-[var(--color-text)]/30">Cancel</Button>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
