"use client";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  Checkbox,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
  Label,
  ScrollArea,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@talos-ui/ui";

export function LabelExample() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="device-name">Device name</Label>
      <Input id="device-name" placeholder="LabJack T7" />
    </div>
  );
}

export function CheckboxExample() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="stream-enabled" defaultChecked />
      <Label htmlFor="stream-enabled">Enable channel</Label>
    </div>
  );
}

export function SelectExample() {
  return (
    <Select defaultValue="10v">
      <SelectTrigger className="w-56">
        <SelectValue placeholder="Voltage range" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="1v">±1 V</SelectItem>
        <SelectItem value="10v">±10 V</SelectItem>
        <SelectItem value="100v">±100 V</SelectItem>
      </SelectContent>
    </Select>
  );
}

export function DialogExample() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Stop streaming?</DialogTitle>
          <DialogDescription>
            Active channels will stop ingesting until you start again.
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-end gap-2">
          <DialogClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Stop</Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function DropdownMenuExample() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Panel actions</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>Manage panel</DropdownMenuLabel>
        <DropdownMenuItem>Duplicate</DropdownMenuItem>
        <DropdownMenuItem>Expand</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Remove</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function TooltipExample() {
  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Hover for context</Button>
        </TooltipTrigger>
        <TooltipContent>Live within the last 30 seconds</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

export function TabsExample() {
  return (
    <Tabs defaultValue="channels" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="channels">Channels</TabsTrigger>
        <TabsTrigger value="events">Events</TabsTrigger>
      </TabsList>
      <TabsContent value="channels" className="text-sm text-[var(--muted-foreground)]">
        Active stream channels for this run.
      </TabsContent>
      <TabsContent value="events" className="text-sm text-[var(--muted-foreground)]">
        Threshold crossings and annotations.
      </TabsContent>
    </Tabs>
  );
}

export function SeparatorExample() {
  return (
    <div className="w-full max-w-sm space-y-3">
      <div>
        <p className="text-sm font-medium">Run brief</p>
        <p className="text-sm text-[var(--muted-foreground)]">Updated a few seconds ago</p>
      </div>
      <Separator />
      <p className="text-sm">Three operators are watching this workbook.</p>
    </div>
  );
}

export function AvatarExample() {
  return (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" />
        <AvatarFallback>AM</AvatarFallback>
      </Avatar>
      <div>
        <p className="text-sm font-medium">Avery Morgan</p>
        <p className="text-sm text-[var(--muted-foreground)]">Test engineer</p>
      </div>
    </div>
  );
}

export function ScrollAreaExample() {
  return (
    <ScrollArea className="h-40 w-full max-w-sm border border-[var(--border)] bg-[var(--surface)]">
      <div className="space-y-4 p-4">
        {["Ingest", "Monitor", "Analyze", "Report", "Archive", "Replay"].map(
          (phase, index) => (
            <div key={phase}>
              <p className="text-sm font-medium">{phase}</p>
              <p className="text-xs text-[var(--muted-foreground)]">
                Phase {index + 1} notes and working decisions.
              </p>
            </div>
          ),
        )}
      </div>
    </ScrollArea>
  );
}
