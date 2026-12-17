import 'package:flutter/material.dart';
import '../tokens/tokens.dart';
import '../theme/nk_palette.dart';

class NKSwitch extends StatelessWidget {
  final bool value;
  final ValueChanged<bool>? onChanged;
  final String? label;
  final bool disabled;

  const NKSwitch({
    super.key,
    required this.value,
    this.onChanged,
    this.label,
    this.disabled = false,
  });

  @override
  Widget build(BuildContext context) {
    final p = NKPalette.of(context);
    final effective = disabled ? null : onChanged;
    final control = Switch(
      value: value,
      onChanged: effective,
      activeThumbColor: p.onPrimary,
      activeTrackColor: p.primary,
      inactiveThumbColor: p.neutral0,
      inactiveTrackColor: p.neutral300,
      trackOutlineColor: WidgetStateProperty.all(p.neutral300),
    );
    if (label == null) return control;
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        control,
        const SizedBox(width: NKSpacing.xs),
        Text(
          label!,
          style: TextStyle(
            fontSize: NKTypography.fontSizeSm,
            color: disabled ? p.neutral500 : p.neutral800,
          ),
        ),
      ],
    );
  }
}
