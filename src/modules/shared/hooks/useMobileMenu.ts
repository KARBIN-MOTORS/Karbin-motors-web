import { useCallback, useEffect, useId, useRef, useState } from "react";

const FOCUSABLE_SELECTOR =
	'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function getFocusableElements(container: HTMLElement): HTMLElement[] {
	return Array.from(
		container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
	).filter((element) => {
		const style = window.getComputedStyle(element);
		return (
			element.tabIndex >= 0 &&
			style.display !== "none" &&
			style.visibility !== "hidden"
		);
	});
}

function setBackgroundInert(container: HTMLElement | null): () => void {
	const inertedElements: HTMLElement[] = [];
	let current: HTMLElement | null = container;

	while (current && current !== document.body) {
		const parent = current.parentElement;
		if (!parent) break;

		for (const sibling of Array.from(parent.children)) {
			if (
				sibling !== current &&
				sibling instanceof HTMLElement &&
				!sibling.inert
			) {
				sibling.inert = true;
				inertedElements.push(sibling);
			}
		}

		current = parent;
	}

	return () => {
		for (const element of inertedElements) {
			element.inert = false;
		}
	};
}

export const useMobileMenu = () => {
	const [isOpen, setIsOpen] = useState(false);
	const [isMounted, setIsMounted] = useState(false);
	const menuId = useId();
	const containerRef = useRef<HTMLDivElement>(null);
	const triggerRef = useRef<HTMLButtonElement>(null);
	const panelRef = useRef<HTMLDivElement>(null);
	const wasOpenRef = useRef(false);

	const toggleMenu = useCallback(() => setIsOpen((current) => !current), []);
	const closeMenu = useCallback(() => setIsOpen(false), []);

	useEffect(() => {
		if (isOpen) {
			setIsMounted(true);
			return;
		}

		const timeout = window.setTimeout(() => setIsMounted(false), 240);
		return () => window.clearTimeout(timeout);
	}, [isOpen]);

	useEffect(() => {
		if (!isOpen) {
			return;
		}

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				event.preventDefault();
				closeMenu();
				return;
			}

			if (event.key !== "Tab" || !panelRef.current) {
				return;
			}

			const focusable = getFocusableElements(
				containerRef.current ?? panelRef.current,
			);
			if (focusable.length === 0) {
				event.preventDefault();
				panelRef.current.focus({ preventScroll: true });
				return;
			}

			const first = focusable[0];
			const last = focusable[focusable.length - 1];
			const active = document.activeElement;
			const trigger = triggerRef.current;
			const activeIndex = focusable.indexOf(active as HTMLElement);

			if (event.shiftKey) {
				if (active === panelRef.current) {
					event.preventDefault();
					trigger?.focus();
				} else if (active === first || activeIndex < 0) {
					event.preventDefault();
					last.focus();
				}
			} else if (active === panelRef.current) {
				event.preventDefault();
				(
					focusable[focusable.indexOf(trigger as HTMLElement) + 1] ?? first
				).focus();
			} else if (active === last || activeIndex < 0) {
				event.preventDefault();
				first.focus();
			}
		};

		document.addEventListener("keydown", handleKeyDown);
		return () => document.removeEventListener("keydown", handleKeyDown);
	}, [closeMenu, isOpen]);

	useEffect(() => {
		if (!isOpen) {
			if (wasOpenRef.current) {
				wasOpenRef.current = false;
				triggerRef.current?.focus({ preventScroll: true });
			}
			return;
		}

		if (!isMounted) {
			return;
		}

		wasOpenRef.current = true;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const restoreInert = setBackgroundInert(containerRef.current);

		panelRef.current?.focus({ preventScroll: true });

		return () => {
			document.body.style.overflow = previousOverflow;
			restoreInert();
		};
	}, [isMounted, isOpen]);

	return {
		isOpen,
		isMounted,
		menuId,
		containerRef,
		triggerRef,
		panelRef,
		toggleMenu,
		closeMenu,
	};
};
