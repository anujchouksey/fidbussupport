import { ChatWidget } from '../components/widget/ChatWidget';

export function EmbedPage() {
    // This page is intended to be loaded inside an iframe.
    // We make the background transparent so it blends with the parent site.
    return (
        <div className="h-screen w-screen bg-transparent flex flex-col items-end justify-end p-0">
            {/* The widget handles its own positioning, but for embed we might want to override */}
            <div className="relative">
                <ChatWidget title="FidBus Support" subtitle="Connected to fidbus.fidlogic.com" brandColor="bg-brand-600" />
            </div>
        </div>
    );
}
