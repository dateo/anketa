# Building the BSI catalog

`create_catalog.py` builds `../catalogs/bsi2023.yml` from the Word edition of the
BSI IT-Grundschutz-Kompendium 2023. The Word files are not kept in this repository;
download them from the BSI before you run the script.

1. Download "IT-Grundschutz-Bausteine (Edition 2023) im MS-Word-Format als ZIP-Datei" from
   the BSI's download page for the modules:
   <https://www.bsi.bund.de/DE/Themen/Unternehmen-und-Organisationen/Standards-und-Zertifizierung/IT-Grundschutz/IT-Grundschutz-Kompendium/IT-Grundschutz-Bausteine/Bausteine_Download_Edition_node.html>
   (direct link:
   <https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Grundschutz/IT-GS-Kompendium_Einzel_PDFs_2023/Zip_Datei_Edition_2023_Word.html>).
2. Unpack the `.docx` files into `anketa-bsi/Edition_2023_Word/` (Git ignores this folder).
3. Make the file names free of umlauts, spaces and brackets, for example with
   `detox -v Edition_2023_Word/`.
4. Run the script:

```sh
pip install -r requirements.txt
python create_catalog.py   # writes ../catalogs/bsi2023.yml
```

`XML_Kompendium_2023.xml` is the BSI's XML edition of the same Kompendium. It stays in
the repository as the reviewable text of the source; the script does not read it.

`simplify_docx/` is a copy of Microsoft's
[Simplify-Docx](https://github.com/microsoft/Simplify-Docx), under the MIT licence in
[simplify_docx/LICENSE](simplify_docx/LICENSE).
