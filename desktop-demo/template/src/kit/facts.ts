/**
 * The facts that the videos show: names, values, options and wording of the real app. Take them from the app's
 * source code or its real UI, and import them in every video, so that no video invents its own.
 */
export const app = {
  name: 'AppName',
  tagline: 'One line about what the app does for the user.',
  link: 'github.com/you/app',
  // The items of the app's menu bar menu, in the order and with the wording of the real app.
  menu: [
    { label: 'New Note', detail: '⌘N' },
    { label: 'Search Notes…', detail: '⌘F' },
    { label: 'Settings…', separatorBefore: true },
  ],
};
