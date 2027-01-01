<script setup lang="ts">
import { ref } from "vue";
import { Button, LinkButton } from "@dicehub/phi/components/button";
import { ButtonGroup } from "@dicehub/phi/components/button-group";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@dicehub/phi/components/dropdown";
import { PhCaretDown } from "@phosphor-icons/vue";

type DemoVariant =
  | "preview"
  | "split-button"
  | "mixed-controls"
  | "disabled-split"
  | "disabled-tooltip"
  | "sizes"
  | "rtl";

const disabledActions = [
  { label: "Deploy", variant: "primary", option: "Deploy to staging" },
  { label: "Export", variant: "secondary", option: "Export as CSV" },
  { label: "Delete", variant: "destructive", option: "Delete permanently" },
] as const;

const deploying = ref(false);
function deploy() {
  deploying.value = true;
  setTimeout(() => { deploying.value = false; }, 2000);
}

withDefaults(
  defineProps<{
    variant?: DemoVariant;
  }>(),
  {
    variant: "preview",
  },
);
</script>

<template>
  <div class="button-group-demo" :data-variant="variant">
    <ButtonGroup v-if="variant === 'preview' || variant === 'split-button'" aria-label="Deploy">
      <Button
        variant="primary"
        :loading="deploying"
        :disabled="deploying"
        @click="variant === 'split-button' && deploy()"
      >Deploy</Button>
      <DropdownMenu v-if="variant === 'split-button'">
        <DropdownMenuTrigger>
          <Button :disabled="deploying" :icon="PhCaretDown" aria-label="More deploy options" shape="square" variant="primary" />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem value="staging">Deploy to staging</DropdownMenuItem>
          <DropdownMenuItem value="production">Deploy to production</DropdownMenuItem>
          <DropdownMenuItem value="rollback">Roll back the last release</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Button
        v-else
        :icon="PhCaretDown"
        aria-label="More deploy options"
        shape="square"
        variant="primary"
      />
    </ButtonGroup>

    <ButtonGroup v-else-if="variant === 'mixed-controls'" aria-label="Documentation actions">
      <Button variant="secondary">Open editor</Button>
      <LinkButton href="/docs/cli" variant="secondary">Read the CLI guide</LinkButton>
    </ButtonGroup>

    <div v-else-if="variant === 'disabled-split'" class="button-group-demo__stack">
      <ButtonGroup v-for="action in disabledActions" :key="action.label" :aria-label="action.label">
        <Button
          disabled
          :variant="action.variant"
          :title="action.variant === 'secondary' ? 'Requires export permission' : undefined"
        >{{ action.label }}</Button>
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Button
              disabled
              :aria-label="`More ${action.label.toLowerCase()} options`"
              :icon="PhCaretDown"
              shape="square"
              :variant="action.variant"
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem disabled value="alternate">{{ action.option }}</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </ButtonGroup>
    </div>

    <ButtonGroup v-else-if="variant === 'disabled-tooltip'" aria-label="Publish">
      <Button>Save draft</Button>
      <Button disabled title="Requires the reviewer role">Publish</Button>
    </ButtonGroup>

    <div v-else-if="variant === 'sizes'" class="button-group-demo__stack">
      <ButtonGroup aria-label="Extra small actions">
        <Button size="xs">Cancel</Button>
        <Button size="xs" variant="primary">Confirm</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Small actions">
        <Button size="sm">Cancel</Button>
        <Button size="sm" variant="primary">Confirm</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Base actions">
        <Button>Cancel</Button>
        <Button variant="primary">Confirm</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Large actions">
        <Button size="lg">Cancel</Button>
        <Button size="lg" variant="primary">Confirm</Button>
      </ButtonGroup>
    </div>

    <ButtonGroup v-else-if="variant === 'rtl'" aria-label="إجراءات" dir="rtl">
      <Button>إلغاء</Button>
      <DropdownMenu dir="rtl">
        <DropdownMenuTrigger>
          <Button :icon="PhCaretDown" aria-label="المزيد من الخيارات" shape="square" />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem value="save">حفظ</DropdownMenuItem>
          <DropdownMenuItem value="discard">تجاهل</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  </div>
</template>

<style src="./ButtonGroupDocsDemo.css"></style>
