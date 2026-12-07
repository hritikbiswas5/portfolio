// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem().title('Site Settings').child(
        S.document().schemaType('siteSettings').documentId('siteSettings')
      ),
      S.listItem().title('Home').child(
        S.document().schemaType('home').documentId('home')
      ),
      S.listItem().title('About').child(
        S.document().schemaType('about').documentId('about')
      ),
      S.divider(),
      S.documentTypeListItem('project').title('Projects'),
      S.documentTypeListItem('experience').title('Experience'),
      S.documentTypeListItem('education').title('Education')
    ])
