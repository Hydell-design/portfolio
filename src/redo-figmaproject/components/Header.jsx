import { Tabs } from "@ark-ui/react/tabs";

const TABS = [
  { value: "chat", label: "Chat" },
  { value: "colab", label: "Colab" },
  { value: "code", label: "Code" },
];

export default function Header() {
  return (
    <header className="flex justify-center bg-surface py-4">
      <Tabs.Root defaultValue="chat">
        <Tabs.List className="inline-flex gap-1 rounded-md border border-border bg-border p-1">
          {TABS.map((tab) => (
            <Tabs.Trigger
              key={tab.value}
              value={tab.value}
              className="rounded-sm px-6 py-2 text-sm font-medium text-text-muted transition-colors duration-150 hover:text-text data-[selected]:bg-bg data-[selected]:text-text data-[selected]:shadow-sm"
            >
              {tab.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
      </Tabs.Root>
    </header>
  );
}
