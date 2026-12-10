/* eslint-disable @typescript-eslint/no-unsafe-argument -- fix */
/* eslint-disable @typescript-eslint/no-unsafe-return -- fix */
/* eslint-disable @typescript-eslint/no-unsafe-member-access -- meh */
/**
 * This plugin contains all the logic for setting up the singletons
 */

import { type DocumentDefinition } from 'sanity';
import { type StructureResolver } from 'sanity/structure';
import { CogIcon, UserIcon } from '@sanity/icons';

const SINGLETONS = [
  { id: 'home', _type: 'home', title: 'Home Page' },
  { id: 'blogPortal', _type: 'blogPortal', title: 'Blog Portal' },
];
const LANGUAGES = [
  { id: `en`, title: `English` },
  { id: `ar`, title: `Arabic` },
];

export const singletonPlugin = (types: string[]) => {
  return {
    name: 'singletonPlugin',
    document: {
      // Hide 'Singletons (such as Home)' from new document options
      // https://user-images.githubusercontent.com/81981/195728798-e0c6cf7e-d442-4e58-af3a-8cd99d7fcc28.png
      newDocumentOptions: (prev: any[], { creationContext }: any) => {
        if (creationContext.type === 'global') {
          return prev.filter((templateItem) => !types.includes(templateItem.templateId));
        }

        return prev;
      },
      // Removes the "duplicate" action on the Singletons (such as Home)
      actions: (prev: any[], { schemaType }: any) => {
        if (types.includes(schemaType)) {
          return prev.filter(({ action }) => action !== 'duplicate');
        }

        return prev;
      },
    },
  };
};

// The StructureResolver is how we're changing the DeskTool structure to linking to document (named Singleton)
// like how "Home" is handled.
export const pageStructure = (typeDefArray: DocumentDefinition[]): StructureResolver => {
  return (S) => {
    // Goes through all of the singletons that were provided and translates them into something the
    // Desktool can understand
    const singletonItems = SINGLETONS.map((singleton) =>
      S.listItem()
        .title(singleton.title)
        .id(singleton.id)
        .child(
          S.list()
            .title(singleton.title)
            .id(singleton.id)
            .items(
              LANGUAGES.map((language) =>
                S.documentListItem()
                  .schemaType(singleton._type)
                  .id(`${singleton.id}-${language.id}`)
                  .title(`${singleton.title} (${language.id.toLocaleUpperCase()})`)
              )
            )
            .canHandleIntent(
              (intentName, params) => intentName === 'edit' && params.id.startsWith(singleton.id)
            )
        )
    );

    const settings = S.listItem()
      .title('Settings')
      .icon(CogIcon)
      .child(S.editor().id('settings').schemaType('settings').documentId('settings'));

    const cookieConsent = S.listItem()
      .title('Cookie Consent')
      .icon(UserIcon)
      .child(
        S.editor().id('cookieConsent').schemaType('cookieConsent').documentId('cookieConsent')
      );

    // The default root list items (except custom ones)
    const defaultListItems = S.documentTypeListItems().filter(
      (listItem) => !typeDefArray.find((singleton) => singleton.name === listItem.getId())
    );

    return S.list()
      .title('Content')
      .items([settings, cookieConsent, ...singletonItems, S.divider(), ...defaultListItems]);
  };
};
