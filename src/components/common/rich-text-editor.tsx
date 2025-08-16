'use client';

import {
    LexicalComposer,
    InitialConfigType,
} from '@lexical/react/LexicalComposer';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { LexicalErrorBoundary } from '@lexical/react/LexicalErrorBoundary';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';
import { OnChangePlugin } from '@lexical/react/LexicalOnChangePlugin';
import { HeadingNode, QuoteNode } from '@lexical/rich-text';
import { $getRoot, EditorState, TextNode } from 'lexical';
import { useCallback, useRef, useState } from 'react';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { FORMAT_TEXT_COMMAND } from 'lexical';
import { LoaderIcon } from '@/assets/svgs';

function ToolbarPlugin() {
    const [editor] = useLexicalComposerContext();

    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const imageInputRef = useRef<HTMLInputElement | null>(null);

    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            editor.update(() => {
                const img = document.createElement('img');
                img.src = reader.result as string;
                const selection = window.getSelection();
                if (selection?.rangeCount) {
                    selection.getRangeAt(0).insertNode(img);
                }
            });
        };
        reader.readAsDataURL(file);
    };

    return (
        <div className="mb-2 flex space-x-2 text-sm text-gray-600">
            <button
                onClick={() =>
                    editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'bold' as any)
                }
                className="rounded px-2 py-1 hover:bg-gray-200"
            >
                B
            </button>
            <button
                onClick={() =>
                    editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'italic')
                }
                className="rounded px-2 py-1 hover:bg-gray-200"
            >
                I
            </button>
            <button
                onClick={() =>
                    editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'underline')
                }
                className="rounded px-2 py-1 hover:bg-gray-200"
            >
                U
            </button>
            <button
                onClick={() => fileInputRef.current?.click()}
                className="rounded px-2 py-1"
                disabled
            >
                📎
            </button>
            <button
                onClick={() => imageInputRef.current?.click()}
                className="rounded px-2 py-1"
                disabled
            >
                🖼️
            </button>

            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                onChange={(e) =>
                    console.log('Selected file:', e.target.files?.[0])
                }
            />
            <input
                type="file"
                accept="image/*"
                ref={imageInputRef}
                className="hidden"
                onChange={handleImageUpload}
            />
        </div>
    );
}

type Props = {
    onChange?: (html: string) => void;
    placeholder?: string;
    isLoading?: boolean;
    isError?: boolean;
    error?: string | null;
};

const editorConfig: InitialConfigType = {
    namespace: 'RichTextEditor',
    theme: {
        paragraph: 'mb-2',
        heading: {
            h1: 'text-2xl font-bold',
            h2: 'text-xl font-semibold',
        },
        quote: 'pl-4 border-l-4 italic text-muted-foreground',
        bold: 'font-bold',
        italic: 'italic',
        underline: 'underline',
    },
    onError(error) {
        throw error;
    },
    nodes: [HeadingNode, QuoteNode, TextNode],
};

export default function RichTextEditor({
    onChange,
    placeholder,
    isLoading,
    isError,
    error,
}: Props) {
    const [editorContent, setEditorContent] = useState('');

    const handleChange = useCallback((editorState: EditorState) => {
        editorState.read(() => {
            const html = $getRoot().getTextContent();
            setEditorContent(html);
        });
    }, []);

    return (
        <div className="space-y-4 rounded-xl bg-gray-50 p-4">
            <LexicalComposer initialConfig={editorConfig}>
                <div className="rounded-md border bg-white p-4">
                    <ToolbarPlugin />
                    <RichTextPlugin
                        contentEditable={
                            <ContentEditable
                                className="min-h-[100px] text-sm outline-none"
                                placeholder={() => (
                                    <div className="text-gray-400">
                                        Add Comment...
                                    </div>
                                )}
                                aria-placeholder={
                                    placeholder || 'Add Comment...'
                                }
                            />
                        }
                        ErrorBoundary={LexicalErrorBoundary}
                    />
                </div>
                <HistoryPlugin />
                <OnChangePlugin onChange={handleChange} />
            </LexicalComposer>

            <div className="flex flex-col items-end space-y-1">
                {isError && error && (
                    <p className="text-sm font-medium text-red-600">{error}</p>
                )}
                <button
                    onClick={() => {
                        onChange?.(editorContent);
                    }}
                    className="rounded-md bg-blue-600 px-5 py-1.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                    {isLoading ? (
                        <LoaderIcon className="size-5 animate-spin" />
                    ) : (
                        'Comment'
                    )}
                </button>
            </div>
        </div>
    );
}
