import { useState } from 'react';
import { getPortalNavigation } from '../../config/navigation';
import Sidebar from './Sidebar';
import TopHeader from './TopHeader';

/**
 * Reusable portal layout shell shared across Super Admin, Admin, Team Lead,
 * Employee, and Client portals. Navigation items are driven by `role`.
 */
export default function DashboardLayout({
  role,
  user,
  activeItemId,
  pageTitle,
  onSelectItem,
  searchQuery,
  onSearchChange,
  notifications,
  unreadNotificationCount,
  notificationsLoading = false,
  onMarkAllRead,
  onSelectNotification,
  onDeleteNotification,
  onViewAllNotifications,
  onOpenProfile,
  onLogout,
  devPortalSwitch = null,
  children,
}) {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  const { items: navItems } = getPortalNavigation(role);
  const activeNavItem = navItems.find((item) => item.id === activeItemId);
  const resolvedTitle = pageTitle || activeNavItem?.label || 'Dashboard';

  const handleOpenSettings = () => {
    const settingsItem = navItems.find((item) => item.id === 'settings');
    onSelectItem(settingsItem ? settingsItem.id : navItems[0]?.id || 'dashboard');
  };

  return (
    <div className="flex min-h-screen w-full overflow-x-clip bg-[#F8F8F6] text-[#292929]">
      <Sidebar
        navItems={navItems}
        activeItemId={activeItemId}
        onSelectItem={onSelectItem}
        onLogout={onLogout}
        isExpanded={isSidebarExpanded}
        isMobileOpen={isMobileDrawerOpen}
        onCloseMobile={() => setIsMobileDrawerOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopHeader
          pageTitle={resolvedTitle}
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          isSidebarExpanded={isSidebarExpanded}
          onToggleSidebar={() => setIsSidebarExpanded((prev) => !prev)}
          onOpenMobileMenu={() => setIsMobileDrawerOpen(true)}
          user={user}
          notifications={notifications}
          unreadNotificationCount={unreadNotificationCount}
          notificationsLoading={notificationsLoading}
          onMarkAllRead={onMarkAllRead}
          onSelectNotification={onSelectNotification}
          onDeleteNotification={onDeleteNotification}
          onViewAllNotifications={onViewAllNotifications}
          onOpenProfile={onOpenProfile}
          onOpenSettings={handleOpenSettings}
          onLogout={onLogout}
          devPortalSwitch={devPortalSwitch}
        />

        <main className="flex flex-1 flex-col gap-[16px] p-4 md:p-[22px] min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
