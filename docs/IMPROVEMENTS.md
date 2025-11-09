# Improvements
1) Saving bytecode to s3 or something like that
2) Logs created asynchronously by queuing like saving docs
3) adding pub /sub to the document ws serrver and the project ws server
4)search functionality happening of frontend

known limitations
1) Unnecessary db calls fixes (some db calls are unoptimized and unnecessary)
2) Diff not shown neatly (abhi it is shown normally like no dff highlighting like github or vs code but it can be shown by a paid service https://tiptap.dev/docs/collaboration/documents/snapshot-compare . By free libariries i was unable to solve the issue )
3) Not yet that professional UI can be improved more
4) Not that secure endpoints(some endpoints are not secure like the viewer can edit agar postman se hit kiya toh)
5) too much loading time as uint8array is stored and fetched and then converted on frontend to a form which the ydoc( yjs ) understands causing heavy task happening on frontend causing more loading for larger documents 


may be a drawback
1) Editor real time cursor trying to implement by default method (i implemented it using plugin not by method which the library by default provided it may be more optimal but was causing bugs i wasn't able to fix so i created a custom plugin. So it may be a drawback or may not be unsure about it).