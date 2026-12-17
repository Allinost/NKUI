import 'package:flutter/material.dart';
import '../tokens/tokens.dart';
import '../theme/nk_palette.dart';

class NKEmpty extends StatelessWidget {
  final IconData? icon;
  final String title;
  final String? description;
  final Widget? action;

  const NKEmpty({
    super.key,
    this.icon,
    this.title = '暂无数据',
    this.description,
    this.action,
  });

  @override
  Widget build(BuildContext context) {
    final p = NKPalette.of(context);
    return Center(
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: NKSpacing.xl, horizontal: NKSpacing.lg),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(icon ?? Icons.inbox_outlined, size: 48, color: p.neutral400),
            const SizedBox(height: NKSpacing.sm),
            Text(
              title,
              style: TextStyle(fontSize: NKTypography.fontSizeBase, color: p.neutral600),
            ),
            if (description != null && description!.isNotEmpty) ...[
              const SizedBox(height: NKSpacing.xs),
              Text(
                description!,
                textAlign: TextAlign.center,
                style: TextStyle(fontSize: NKTypography.fontSizeSm, color: p.neutral500),
              ),
            ],
            if (action != null) ...[
              const SizedBox(height: NKSpacing.md),
              action!,
            ],
          ],
        ),
      ),
    );
  }
}
