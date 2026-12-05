// OUI loads every icon on first use with import('./assets/' + name + '.js').
// Vite 8 bundles OUI into one file, so that relative path points nowhere and
// the icons stay empty (the requests end in 404). Registering the icons up
// front, as OUI allows with appendIconComponentCache, skips that import.
// OUI has two icon components with a cache each: EuiIcon, which the Eui*
// components use, and OuiIcon. Both get the same icons.
//
// The list holds the icons the app names (alert, documentEdit, iInCircle) and
// those of the OUI components it uses: the tree view, combo box, date picker,
// Markdown editor, modal, form controls and call-out. beaker is OUI's fallback.
// An icon missing here shows as empty: add it to both lists below.
import { appendIconComponentCache as appendOuiIcons } from '@opensearch-project/oui/es/components/icon/icon';
import { appendIconComponentCache as appendEuiIcons } from '@opensearch-project/oui/es/eui_components/icon/icon';
import { icon as alertOui } from '@opensearch-project/oui/es/components/icon/assets/alert';
import { icon as alertEui } from '@opensearch-project/oui/es/eui_components/icon/assets/alert';
import { icon as arrowDownOui } from '@opensearch-project/oui/es/components/icon/assets/arrow_down';
import { icon as arrowDownEui } from '@opensearch-project/oui/es/eui_components/icon/assets/arrow_down';
import { icon as arrowLeftOui } from '@opensearch-project/oui/es/components/icon/assets/arrow_left';
import { icon as arrowLeftEui } from '@opensearch-project/oui/es/eui_components/icon/assets/arrow_left';
import { icon as arrowRightOui } from '@opensearch-project/oui/es/components/icon/assets/arrow_right';
import { icon as arrowRightEui } from '@opensearch-project/oui/es/eui_components/icon/assets/arrow_right';
import { icon as arrowUpOui } from '@opensearch-project/oui/es/components/icon/assets/arrow_up';
import { icon as arrowUpEui } from '@opensearch-project/oui/es/eui_components/icon/assets/arrow_up';
import { icon as beakerOui } from '@opensearch-project/oui/es/components/icon/assets/beaker';
import { icon as beakerEui } from '@opensearch-project/oui/es/eui_components/icon/assets/beaker';
import { icon as calendarOui } from '@opensearch-project/oui/es/components/icon/assets/calendar';
import { icon as calendarEui } from '@opensearch-project/oui/es/eui_components/icon/assets/calendar';
import { icon as checkOui } from '@opensearch-project/oui/es/components/icon/assets/check';
import { icon as checkEui } from '@opensearch-project/oui/es/eui_components/icon/assets/check';
import { icon as clockOui } from '@opensearch-project/oui/es/components/icon/assets/clock';
import { icon as clockEui } from '@opensearch-project/oui/es/eui_components/icon/assets/clock';
import { icon as colorOui } from '@opensearch-project/oui/es/components/icon/assets/color';
import { icon as colorEui } from '@opensearch-project/oui/es/eui_components/icon/assets/color';
import { icon as copyOui } from '@opensearch-project/oui/es/components/icon/assets/copy';
import { icon as copyEui } from '@opensearch-project/oui/es/eui_components/icon/assets/copy';
import { icon as crossOui } from '@opensearch-project/oui/es/components/icon/assets/cross';
import { icon as crossEui } from '@opensearch-project/oui/es/eui_components/icon/assets/cross';
import { icon as crossInACircleFilledOui } from '@opensearch-project/oui/es/components/icon/assets/crossInCircleFilled';
import { icon as crossInACircleFilledEui } from '@opensearch-project/oui/es/eui_components/icon/assets/crossInCircleFilled';
import { icon as documentEditOui } from '@opensearch-project/oui/es/components/icon/assets/documentEdit';
import { icon as documentEditEui } from '@opensearch-project/oui/es/eui_components/icon/assets/documentEdit';
import { icon as editorBoldOui } from '@opensearch-project/oui/es/components/icon/assets/editor_bold';
import { icon as editorBoldEui } from '@opensearch-project/oui/es/eui_components/icon/assets/editor_bold';
import { icon as editorCodeBlockOui } from '@opensearch-project/oui/es/components/icon/assets/editor_code_block';
import { icon as editorCodeBlockEui } from '@opensearch-project/oui/es/eui_components/icon/assets/editor_code_block';
import { icon as editorCommentOui } from '@opensearch-project/oui/es/components/icon/assets/editor_comment';
import { icon as editorCommentEui } from '@opensearch-project/oui/es/eui_components/icon/assets/editor_comment';
import { icon as editorItalicOui } from '@opensearch-project/oui/es/components/icon/assets/editor_italic';
import { icon as editorItalicEui } from '@opensearch-project/oui/es/eui_components/icon/assets/editor_italic';
import { icon as editorLinkOui } from '@opensearch-project/oui/es/components/icon/assets/editor_link';
import { icon as editorLinkEui } from '@opensearch-project/oui/es/eui_components/icon/assets/editor_link';
import { icon as editorOrderedListOui } from '@opensearch-project/oui/es/components/icon/assets/editor_ordered_list';
import { icon as editorOrderedListEui } from '@opensearch-project/oui/es/eui_components/icon/assets/editor_ordered_list';
import { icon as editorUnorderedListOui } from '@opensearch-project/oui/es/components/icon/assets/editor_unordered_list';
import { icon as editorUnorderedListEui } from '@opensearch-project/oui/es/eui_components/icon/assets/editor_unordered_list';
import { icon as emptyOui } from '@opensearch-project/oui/es/components/icon/assets/empty';
import { icon as emptyEui } from '@opensearch-project/oui/es/eui_components/icon/assets/empty';
import { icon as eyeOui } from '@opensearch-project/oui/es/components/icon/assets/eye';
import { icon as eyeEui } from '@opensearch-project/oui/es/eui_components/icon/assets/eye';
import { icon as eyeClosedOui } from '@opensearch-project/oui/es/components/icon/assets/eye_closed';
import { icon as eyeClosedEui } from '@opensearch-project/oui/es/eui_components/icon/assets/eye_closed';
import { icon as fullScreenOui } from '@opensearch-project/oui/es/components/icon/assets/full_screen';
import { icon as fullScreenEui } from '@opensearch-project/oui/es/eui_components/icon/assets/full_screen';
import { icon as functionOui } from '@opensearch-project/oui/es/components/icon/assets/function';
import { icon as functionEui } from '@opensearch-project/oui/es/eui_components/icon/assets/function';
import { icon as iInCircleOui } from '@opensearch-project/oui/es/components/icon/assets/iInCircle';
import { icon as iInCircleEui } from '@opensearch-project/oui/es/eui_components/icon/assets/iInCircle';
import { icon as importActionOui } from '@opensearch-project/oui/es/components/icon/assets/import';
import { icon as importActionEui } from '@opensearch-project/oui/es/eui_components/icon/assets/import';
import { icon as linkOui } from '@opensearch-project/oui/es/components/icon/assets/link';
import { icon as linkEui } from '@opensearch-project/oui/es/eui_components/icon/assets/link';
import { icon as listOui } from '@opensearch-project/oui/es/components/icon/assets/list';
import { icon as listEui } from '@opensearch-project/oui/es/eui_components/icon/assets/list';
import { icon as lockOui } from '@opensearch-project/oui/es/components/icon/assets/lock';
import { icon as lockEui } from '@opensearch-project/oui/es/eui_components/icon/assets/lock';
import { icon as logoKibanaOui } from '@opensearch-project/oui/es/components/icon/assets/logo_kibana';
import { icon as logoKibanaEui } from '@opensearch-project/oui/es/eui_components/icon/assets/logo_kibana';
import { icon as logoOpenSearchOui } from '@opensearch-project/oui/es/components/icon/assets/logo_opensearch';
import { icon as logoOpenSearchEui } from '@opensearch-project/oui/es/eui_components/icon/assets/logo_opensearch';
import { icon as numberOui } from '@opensearch-project/oui/es/components/icon/assets/number';
import { icon as numberEui } from '@opensearch-project/oui/es/eui_components/icon/assets/number';
import { icon as paperClipOui } from '@opensearch-project/oui/es/components/icon/assets/paper_clip';
import { icon as paperClipEui } from '@opensearch-project/oui/es/eui_components/icon/assets/paper_clip';
import { icon as popoutOui } from '@opensearch-project/oui/es/components/icon/assets/popout';
import { icon as popoutEui } from '@opensearch-project/oui/es/eui_components/icon/assets/popout';
import { icon as questionInCircleOui } from '@opensearch-project/oui/es/components/icon/assets/question_in_circle';
import { icon as questionInCircleEui } from '@opensearch-project/oui/es/eui_components/icon/assets/question_in_circle';
import { icon as quoteOui } from '@opensearch-project/oui/es/components/icon/assets/quote';
import { icon as quoteEui } from '@opensearch-project/oui/es/eui_components/icon/assets/quote';
import { icon as returnKeyOui } from '@opensearch-project/oui/es/components/icon/assets/return_key';
import { icon as returnKeyEui } from '@opensearch-project/oui/es/eui_components/icon/assets/return_key';
import { icon as searchOui } from '@opensearch-project/oui/es/components/icon/assets/search';
import { icon as searchEui } from '@opensearch-project/oui/es/eui_components/icon/assets/search';
import { icon as stringOui } from '@opensearch-project/oui/es/components/icon/assets/string';
import { icon as stringEui } from '@opensearch-project/oui/es/eui_components/icon/assets/string';
import { icon as userOui } from '@opensearch-project/oui/es/components/icon/assets/user';
import { icon as userEui } from '@opensearch-project/oui/es/eui_components/icon/assets/user';

const ouiIcons = {
  alert: alertOui,
  arrowDown: arrowDownOui,
  arrowLeft: arrowLeftOui,
  arrowRight: arrowRightOui,
  arrowUp: arrowUpOui,
  beaker: beakerOui,
  calendar: calendarOui,
  check: checkOui,
  clock: clockOui,
  color: colorOui,
  copy: copyOui,
  cross: crossOui,
  crossInACircleFilled: crossInACircleFilledOui,
  documentEdit: documentEditOui,
  editorBold: editorBoldOui,
  editorCodeBlock: editorCodeBlockOui,
  editorComment: editorCommentOui,
  editorItalic: editorItalicOui,
  editorLink: editorLinkOui,
  editorOrderedList: editorOrderedListOui,
  editorUnorderedList: editorUnorderedListOui,
  empty: emptyOui,
  eye: eyeOui,
  eyeClosed: eyeClosedOui,
  fullScreen: fullScreenOui,
  function: functionOui,
  iInCircle: iInCircleOui,
  importAction: importActionOui,
  link: linkOui,
  list: listOui,
  lock: lockOui,
  logoKibana: logoKibanaOui,
  logoOpenSearch: logoOpenSearchOui,
  number: numberOui,
  paperClip: paperClipOui,
  popout: popoutOui,
  questionInCircle: questionInCircleOui,
  quote: quoteOui,
  returnKey: returnKeyOui,
  search: searchOui,
  string: stringOui,
  user: userOui,
};

const euiIcons = {
  alert: alertEui,
  arrowDown: arrowDownEui,
  arrowLeft: arrowLeftEui,
  arrowRight: arrowRightEui,
  arrowUp: arrowUpEui,
  beaker: beakerEui,
  calendar: calendarEui,
  check: checkEui,
  clock: clockEui,
  color: colorEui,
  copy: copyEui,
  cross: crossEui,
  crossInACircleFilled: crossInACircleFilledEui,
  documentEdit: documentEditEui,
  editorBold: editorBoldEui,
  editorCodeBlock: editorCodeBlockEui,
  editorComment: editorCommentEui,
  editorItalic: editorItalicEui,
  editorLink: editorLinkEui,
  editorOrderedList: editorOrderedListEui,
  editorUnorderedList: editorUnorderedListEui,
  empty: emptyEui,
  eye: eyeEui,
  eyeClosed: eyeClosedEui,
  fullScreen: fullScreenEui,
  function: functionEui,
  iInCircle: iInCircleEui,
  importAction: importActionEui,
  link: linkEui,
  list: listEui,
  lock: lockEui,
  logoKibana: logoKibanaEui,
  logoOpenSearch: logoOpenSearchEui,
  number: numberEui,
  paperClip: paperClipEui,
  popout: popoutEui,
  questionInCircle: questionInCircleEui,
  quote: quoteEui,
  returnKey: returnKeyEui,
  search: searchEui,
  string: stringEui,
  user: userEui,
};

appendOuiIcons(ouiIcons);
appendEuiIcons(euiIcons);

/** The icon types registered in both caches. */
export const registeredIcons: readonly string[] = Object.keys(euiIcons);
