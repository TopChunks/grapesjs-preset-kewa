/* eslint-disable no-else-return */
import ContentService from '../content.service';
import ButtonCloseCommands from './buttonClose.command';

export default class ButtonClose {
  editor;

  /**
   * The close command based on the editor mode
   */
  command;

  /**
   * Add close button with save for Kewa
   */
  constructor(editor) {
    if (!editor) {
      throw new Error('no editor');
    }
    this.editor = editor;
    this.command = this.getCommand();
  }

  addButton() {
    this.editor.Panels.addButton('views', [
      {
        id: 'close',
        className: 'fa fa-times-circle',
        attributes: { title: 'Close' },
        command: this.command,
      },
    ]);
  }

  addCommand() {
    this.editor.Commands.add(this.command, {
      run: this.getCallback(),
    });
  }

  /**
   * Get the close command based on the editor mode
   */
  getCommand() {
    const mode = ContentService.getMode(this.editor);

    if (mode === ContentService.modePageHtml) {
      return 'kewa-editor-page-html-close';
    }
    if (mode === ContentService.modeEmailHtml) {
      return 'kewa-editor-email-html-close';
    }
    if (mode === ContentService.modeEmailMjml) {
      return 'kewa-editor-email-mjml-close';
    }
    throw new Error(`no valid builder mode: ${mode}`);
  }

  /**
   * get the actual Command/Function to be executed on closing of the editor
   * @returns Function
   */
  getCallback() {
    if (this.command === 'kewa-editor-page-html-close') {
      return ButtonCloseCommands.closeEditorPageHtml;
    }
    if (this.command === 'kewa-editor-email-html-close') {
      return ButtonCloseCommands.closeEditorEmailHtml;
    }
    if (this.command === 'kewa-editor-email-mjml-close') {
      return ButtonCloseCommands.closeEditorEmailMjml;
    }
    throw new Error(`no valid command: ${this.command}`);
  }
}
