import { ClipboardIcon, KeyIcon, LockClosedIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, CardHeader, Checkbox, Chip, Input, Listbox, ListboxItem, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Select, SelectItem, Switch, Textarea } from "@heroui/react";
import React from "react";

export default function Addkey() {
  const [name, setName] = React.useState("");
  const [category, setCategory] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [secret, setSecret] = React.useState("");
  const [revealed, setRevealed] = React.useState(false);
  const [rotation, setRotation] = React.useState(true);
  const [open, setOpen] = React.useState(false);

  const categories = [
    { key: "infrastructure", label: "Infrastructure" },
    { key: "payments", label: "Payments" },
    { key: "analytics", label: "Analytics" },
  ];

  const layers = [
    { key: "app", label: "Application AES-256", level: "L1" },
    { key: "hsm", label: "Hardware Security Module", level: "L2" },
    { key: "kms", label: "Cloud KMS Envelope", level: "L3" },
  ];

  const [selectedLayers, setSelectedLayers] = React.useState(["app"]);
  const selectAll = () => setSelectedLayers(layers.map((l) => l.key));
  const clearAll = () => setSelectedLayers([]);

  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)] min-h-full">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
        <Card className="lg:col-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
          <CardHeader className="p-5">
            <h3 className="text-[var(--color-text)] text-lg font-semibold">Add Key</h3>
          </CardHeader>
          <CardBody className="p-5 space-y-4">
            <Input
              label="Key Name"
              labelPlacement="outside-top"
              value={name}
              onValueChange={setName}
              classNames={{
                inputWrapper:
                  "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
                label: "text-[var(--color-text)]",
                input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
              }}
              startContent={<KeyIcon className="w-4 h-4 text-[var(--color-text)]" />}
            />

            <Select
              label="Category"
              labelPlacement="outside-top"
              selectedKeys={category ? [category] : []}
              onSelectionChange={(keys) => setCategory(Array.from(keys)[0] || "")}
              classNames={{
                trigger:
                  "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12",
                popoverContent:
                  "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl",
                label: "text-[var(--color-text)]",
              }}
            >
              {categories.map((c) => (
                <SelectItem key={c.key}>{c.label}</SelectItem>
              ))}
            </Select>

            <Textarea
              label="Description"
              labelPlacement="outside-top"
              value={description}
              onValueChange={setDescription}
              classNames={{
                inputWrapper:
                  "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
                label: "text-[var(--color-text)]",
                input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
              }}
              minRows={3}
              placeholder="What is this key used for?"
            />

            <Input
              label="Secret Value"
              labelPlacement="outside-top"
              type={revealed ? "text" : "password"}
              value={secret}
              onValueChange={setSecret}
              classNames={{
                inputWrapper:
                  "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
                label: "text-[var(--color-text)]",
                input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
              }}
              startContent={
                <LockClosedIcon className="w-4 h-4 text-[var(--color-text)]" />
              }
            />

            <div className="flex items-center justify-between">
              <Checkbox
                isSelected={revealed}
                onValueChange={setRevealed}
                className="text-[var(--color-text)]"
              >
                <span className="text-[var(--color-text)] text-sm">Reveal value</span>
              </Checkbox>
              <Switch
                isSelected={rotation}
                onValueChange={setRotation}
                color="secondary"
              >
                <span className="text-[var(--color-text)] text-sm">
                  Enable auto-rotation
                </span>
              </Switch>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Button
                className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]"
                onPress={() => setOpen(true)}
              >
                Save Key
              </Button>
              <Button
                variant="bordered"
                className="rounded-full text-[var(--color-text)] border-[var(--color-text)]/30"
              >
                Cancel
              </Button>
            </div>
          </CardBody>
        </Card>

        <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
          <CardHeader className="p-5">
            <h3 className="text-[var(--color-text)] text-lg font-semibold">
              Encryption Layers
            </h3>
          </CardHeader>
          <CardBody className="p-5">
            <Listbox
              aria-label="Encryption layers"
              selectedKeys={new Set(selectedLayers)}
              onSelectionChange={(keys) => setSelectedLayers(Array.from(keys))}
              selectionMode="multiple"
              className="gap-2"
            >
              {layers.map((l) => (
                <ListboxItem key={l.key} className="rounded-xl">
                  <div className="flex items-center gap-2">
                    <Chip className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)] text-xs">
                      {l.level}
                    </Chip>
                    <span className="text-[var(--color-text)] text-sm">{l.label}</span>
                  </div>
                </ListboxItem>
              ))}
            </Listbox>
            <div className="mt-4 flex items-center gap-2">
              <Button
                size="sm"
                variant="bordered"
                className="rounded-full text-[var(--color-text)] border-[var(--color-text)]/30"
                onPress={selectAll}
              >
                Select All
              </Button>
              <Button
                size="sm"
                variant="light"
                className="rounded-full text-[var(--color-accent)]"
                onPress={clearAll}
              >
                Clear
              </Button>
            </div>
          </CardBody>
        </Card>

        <Modal
          isOpen={open}
          onClose={() => setOpen(false)}
          classNames={{
            base: "bg-[var(--color-background)] text-[var(--color-text)] rounded-2xl",
            backdrop: "bg-[var(--color-background)]/60",
          }}
        >
          <ModalContent>
            <ModalHeader>Key Created</ModalHeader>
            <ModalBody>
              <p className="text-[var(--color-text)] text-sm">
                Your key has been saved. You can manage rotation and alerts in
                Settings.
              </p>
            </ModalBody>
            <ModalFooter>
              <Button
                className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]"
                onPress={() => setOpen(false)}
              >
                Done
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>

        <section>
          <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
            <CardHeader className="p-5 flex items-center justify-between">
              <h4 className="text-[var(--color-text)] text-base font-semibold">
                Key Preview
              </h4>
              <Button
                size="sm"
                variant="light"
                className="rounded-full text-[var(--color-text)]"
                onPress={() =>
                  globalThis?.navigator?.clipboard?.writeText("\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022")
                }
              >
                <ClipboardIcon className="w-4 h-4 mr-1 text-[var(--color-text)]" />
                Copy masked
              </Button>
            </CardHeader>
            <CardBody className="p-5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[var(--color-text)]/80 text-sm">Name</span>
                <span className="text-[var(--color-text)] text-sm">
                  {name || "\u2014"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--color-text)]/80 text-sm">Category</span>
                <span className="text-[var(--color-text)] text-sm">
                  {category || "\u2014"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--color-text)]/80 text-sm">
                  Auto-rotation
                </span>
                <span className="text-[var(--color-text)] text-sm">
                  {rotation ? "Enabled" : "Disabled"}
                </span>
              </div>
            </CardBody>
          </Card>
        </section>
      </div>
    </div>
  );
}
