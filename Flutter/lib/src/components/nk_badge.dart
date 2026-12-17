import 'package:flutter/material.dart';
import '../tokens/tokens.dart';
import '../theme/nk_palette.dart';

enum NKBadgeVariant { dot, count, text }
enum NKBadgeType { primary, success, warning, danger, info, accent }

class NKBadge extends StatelessWidget {
  final Widget child;
  final NKBadgeVariant variant;
  final int count;
  final String? text;
  final NKBadgeType type;

  const NKBadge({
    super.key,
    required this.child,
    this.variant = NKBadgeVariant.count,
    this.count = 0,
    this.text,
    this.type = NKBadgeType.primary,
  });

  Color _color(NKPalette p) {
    switch (type) {
      case NKBadgeType.primary:
        return p.primary;
      case NKBadgeType.success:
        return p.success;
      case NKBadgeType.warning:
        return p.warning;
      case NKBadgeType.danger:
        return p.error;
      case NKBadgeType.info:
        return p.info;
      case NKBadgeType.accent:
        return p.accent;
    }
  }

  Color _onColor(NKPalette p) {
    switch (type) {
      case NKBadgeType.primary:
        return p.onPrimary;
      case NKBadgeType.success:
        return p.onSuccess;
      case NKBadgeType.warning:
        return p.onWarning;
      case NKBadgeType.danger:
        return p.onError;
      case NKBadgeType.info:
        return p.onInfo;
      case NKBadgeType.accent:
        return p.onAccent;
    }
  }

  @override
  Widget build(BuildContext context) {
    final p = NKPalette.of(context);
    final color = _color(p);
    final onColor = _onColor(p);
    final label = variant == NKBadgeVariant.count
        ? (count > 99 ? '99+' : '$count')
        : (text ?? '');

    Widget badge;
    if (variant == NKBadgeVariant.dot) {
      badge = Container(
        width: 8,
        height: 8,
        decoration: BoxDecoration(color: color, shape: BoxShape.circle),
      );
    } else if (variant == NKBadgeVariant.count) {
      badge = Container(
        constraints: const BoxConstraints(minWidth: 16),
        height: 16,
        padding: const EdgeInsets.symmetric(horizontal: 4),
        alignment: Alignment.center,
        decoration: BoxDecoration(
          color: color,
          borderRadius: BorderRadius.circular(NKRadius.full),
        ),
        child: Text(
          label,
          style: TextStyle(fontSize: NKTypography.fontSizeXs, color: onColor, height: 1),
        ),
      );
    } else {
      badge = Container(
        padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 1),
        decoration: BoxDecoration(
          color: color,
          borderRadius: BorderRadius.circular(NKRadius.full),
        ),
        child: Text(
          label,
          style: TextStyle(fontSize: NKTypography.fontSizeXs, color: onColor, height: 1.2),
        ),
      );
    }

    return Stack(
      clipBehavior: Clip.none,
      children: [
        child,
        Positioned(right: -6, top: -6, child: Semantics(label: label, child: badge)),
      ],
    );
  }
}
