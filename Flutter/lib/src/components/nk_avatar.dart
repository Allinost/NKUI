import 'package:flutter/material.dart';
import '../tokens/tokens.dart';
import '../theme/nk_palette.dart';

enum NKAvatarVariant { circle, square }

class NKAvatar extends StatelessWidget {
  final String? text;
  final IconData? icon;
  final double size;
  final NKAvatarVariant variant;
  final Color? background;

  const NKAvatar({
    super.key,
    this.text,
    this.icon,
    this.size = 40,
    this.variant = NKAvatarVariant.circle,
    this.background,
  });

  @override
  Widget build(BuildContext context) {
    final p = NKPalette.of(context);
    final bg = background ?? p.primary.withValues(alpha: 0.16);
    final fg = p.primary;
    final shape = variant == NKAvatarVariant.circle
        ? BoxShape.circle
        : BoxShape.rectangle;

    Widget content;
    if (icon != null) {
      content = Icon(icon, size: size * 0.5, color: fg);
    } else {
      content = Text(
        text ?? '',
        style: TextStyle(
          fontSize: size * 0.4,
          fontWeight: FontWeight.w600,
          color: fg,
          height: 1,
        ),
      );
    }

    return Container(
      width: size,
      height: size,
      alignment: Alignment.center,
      decoration: BoxDecoration(
        color: bg,
        shape: shape,
        borderRadius: variant == NKAvatarVariant.square
            ? BorderRadius.circular(NKRadius.md)
            : null,
      ),
      child: content,
    );
  }
}
