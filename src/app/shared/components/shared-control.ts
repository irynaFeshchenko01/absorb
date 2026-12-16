import { Directive, input, computed } from '@angular/core';
export type ControlSize = 'small' | 'medium' | 'large';
export interface Choice {
  readonly id: string;
  readonly label: string;
  readonly icon?: string;
}
export interface Color extends Choice {
  readonly hex: string;
}
export interface Palette extends Choice {
  readonly colors: readonly Color[];
}
export interface ColorGroup extends Color {
  readonly shades: readonly Color[];
}
export const labels = {
  en: {
    cancel: 'Cancel',
    save: 'Save changes',
    create: 'Create palette',
    saveNew: 'Save palette',
    remove: 'Remove',
    add: 'Add color',
    apply: 'Apply',
    active: 'Active',
    edit: 'Edit',
    delete: 'Delete',
    name: 'Palette name',
    colors: 'Colors',
    removeColor: 'Remove color',
    removePrompt: 'Remove this color?',
    deletePalette: 'Delete palette',
    irreversible: 'This action cannot be undone.',
    switchTo: 'Switch to',
    keep: 'Your excluded colors will stay unchanged.',
    discard: 'Discard',
    keepEditing: 'Keep editing',
    retry: 'Try again',
    correct: 'Correct',
    dismiss: 'Dismiss',
    reveal: 'Reveal answer',
    back: 'Show question',
    unsupported: 'Choose a PDF, PNG or JPEG file.',
    again: 'Again',
    hard: 'Hard',
    good: 'Good',
    easy: 'Easy',
    addMaterial: 'Add material',
    review: 'Review',
    of: 'of',
    shade: 'Shade',
    pending: 'Save changes to apply this edit.',
  },
  uk: {
    cancel: 'Скасувати',
    save: 'Зберегти зміни',
    create: 'Створити палітру',
    saveNew: 'Зберегти палітру',
    remove: 'Вилучити',
    add: 'Додати колір',
    apply: 'Застосувати',
    active: 'Активна',
    edit: 'Редагувати',
    delete: 'Видалити',
    name: 'Назва палітри',
    colors: 'Кольори',
    removeColor: 'Вилучити колір',
    removePrompt: 'Вилучити цей колір?',
    deletePalette: 'Видалити палітру',
    irreversible: 'Цю дію неможливо скасувати.',
    switchTo: 'Перейти до',
    keep: 'Виключені кольори залишаться без змін.',
    discard: 'Відхилити',
    keepEditing: 'Продовжити редагування',
    retry: 'Спробувати ще раз',
    correct: 'Правильно',
    dismiss: 'Закрити',
    reveal: 'Показати відповідь',
    back: 'Показати запитання',
    unsupported: 'Виберіть файл PDF, PNG або JPEG.',
    again: 'Ще раз',
    hard: 'Складно',
    good: 'Добре',
    easy: 'Легко',
    addMaterial: 'Додати матеріал',
    review: 'Повторити',
    of: 'з',
    shade: 'Відтінок',
    pending: 'Збережіть зміни, щоб застосувати редагування.',
  },
};
@Directive({ host: { '[attr.data-size]': 'size()', '[attr.lang]': 'language()' } })
export abstract class SharedControl {
  readonly size = input<ControlSize>('medium');
  readonly disabled = input(false);
  readonly label = input.required<string>();
  readonly language = input<keyof typeof labels>('en');
  readonly copy = computed(() => labels[this.language()]);
}
