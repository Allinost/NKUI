import 'package:flutter/material.dart';
import 'nkui_flutter.dart';

void main() {
  runApp(const NKUIApp());
}

class NKUIApp extends StatefulWidget {
  const NKUIApp({super.key});

  @override
  State<NKUIApp> createState() => _NKUIAppState();
}

class _NKUIAppState extends State<NKUIApp> {
  bool _darkMode = false;

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'NKUI Flutter',
      theme: NKTheme.light,
      darkTheme: NKTheme.dark,
      themeMode: _darkMode ? ThemeMode.dark : ThemeMode.light,
      home: NKUIHome(onToggleTheme: () => setState(() => _darkMode = !_darkMode)),
    );
  }
}

class NKUIHome extends StatefulWidget {
  final VoidCallback onToggleTheme;

  const NKUIHome({super.key, required this.onToggleTheme});

  @override
  State<NKUIHome> createState() => _NKUIHomeState();
}

class _NKUIHomeState extends State<NKUIHome> {
  bool _switchValue = true;

  @override
  Widget build(BuildContext context) {
    final palette = NKPalette.of(context);
    return Scaffold(
      appBar: AppBar(
        title: const Text('NKUI Flutter'),
        actions: [
          IconButton(
            icon: Icon(
              Theme.of(context).brightness == Brightness.dark
                  ? Icons.light_mode
                  : Icons.dark_mode,
            ),
            tooltip: '切换主题',
            onPressed: widget.onToggleTheme,
          ),
        ],
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(NKSpacing.xl),
        child: Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 1000),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _sectionTitle('Button', palette),
                NKButton(type: NKButtonType.accent, child: const Text('Accent'), onPressed: () {}),
                const SizedBox(height: NKSpacing.md),
                NKSpace(
                  wrap: true,
                  size: NKSpacing.sm,
                  children: [
                    NKButton(type: NKButtonType.primary, child: const Text('Primary'), onPressed: () {}),
                    NKButton(type: NKButtonType.success, child: const Text('Success'), onPressed: () {}),
                    NKButton(type: NKButtonType.warning, child: const Text('Warning'), onPressed: () {}),
                    NKButton(type: NKButtonType.danger, child: const Text('Danger'), onPressed: () {}),
                    NKButton(type: NKButtonType.neutral, child: const Text('Neutral'), onPressed: () {}),
                  ],
                ),
                const SizedBox(height: NKSpacing.md),
                NKSpace(
                  wrap: true,
                  size: NKSpacing.sm,
                  children: [
                    NKButton(variant: NKButtonVariant.outline, child: const Text('Outline'), onPressed: () {}),
                    NKButton(variant: NKButtonVariant.ghost, child: const Text('Ghost'), onPressed: () {}),
                    NKButton(variant: NKButtonVariant.text, child: const Text('Text'), onPressed: () {}),
                  ],
                ),
                const SizedBox(height: NKSpacing.md),
                NKSpace(
                  wrap: true,
                  size: NKSpacing.sm,
                  children: [
                    NKButton(size: NKButtonSize.sm, child: const Text('Small'), onPressed: () {}),
                    NKButton(size: NKButtonSize.md, child: const Text('Medium'), onPressed: () {}),
                    NKButton(size: NKButtonSize.lg, child: const Text('Large'), onPressed: () {}),
                  ],
                ),
                const SizedBox(height: NKSpacing.md),
                NKSpace(
                  wrap: true,
                  size: NKSpacing.sm,
                  children: [
                    const NKButton(loading: true, onPressed: null, child: Text('Loading')),
                    const NKButton(disabled: true, onPressed: null, child: Text('Disabled')),
                    NKButton(round: true, child: const Text('Round'), onPressed: () {}),
                    NKButton(block: true, child: const Text('Block'), onPressed: () {}),
                  ],
                ),
                const SizedBox(height: NKSpacing.xxl),
                _sectionTitle('Input & Textarea-like', palette),
                const NKInput(placeholder: 'Basic input'),
                const SizedBox(height: NKSpacing.md),
                const NKInput(placeholder: 'With clear', clearable: true),
                const SizedBox(height: NKSpacing.md),
                const NKInput(label: 'Username', placeholder: 'With label'),
                const SizedBox(height: NKSpacing.md),
                const NKInput(placeholder: 'With error', error: 'Please enter valid content'),
                const SizedBox(height: NKSpacing.md),
                const NKInput(placeholder: 'Disabled', disabled: true),
                const SizedBox(height: NKSpacing.md),
                const NKInput(placeholder: 'Password', obscureText: true, prefixIcon: Icons.lock_outline),
                const SizedBox(height: NKSpacing.md),
                const NKInput(placeholder: 'With prefix', prefixIcon: Icons.search),
                const SizedBox(height: NKSpacing.xxl),
                _sectionTitle('Tag & Badge', palette),
                NKSpace(
                  wrap: true,
                  size: NKSpacing.sm,
                  children: [
                    NKTag(label: 'primary'),
                    NKTag(label: 'success', type: NKTagType.success),
                    NKTag(label: 'warning', type: NKTagType.warning),
                    NKTag(label: 'danger', type: NKTagType.danger),
                    NKTag(label: 'info', type: NKTagType.info),
                    NKTag(label: 'neutral', type: NKTagType.neutral),
                  ],
                ),
                const SizedBox(height: NKSpacing.md),
                NKSpace(
                  wrap: true,
                  size: NKSpacing.sm,
                  children: [
                    NKTag(label: 'solid', variant: NKTagVariant.solid),
                    NKTag(label: 'solid success', type: NKTagType.success, variant: NKTagVariant.solid),
                    NKTag(label: 'outline', variant: NKTagVariant.outline),
                    NKTag(label: 'closable', round: true, onClose: () {}),
                  ],
                ),
                const SizedBox(height: NKSpacing.md),
                NKSpace(
                  wrap: true,
                  size: NKSpacing.xl,
                  children: [
                    NKBadge(
                      variant: NKBadgeVariant.dot,
                      child: NKButton(size: NKButtonSize.sm, child: const Text('Dot'), onPressed: () {}),
                    ),
                    NKBadge(
                      count: 5,
                      child: NKButton(size: NKButtonSize.sm, child: const Text('Count'), onPressed: () {}),
                    ),
                    NKBadge(
                      count: 100,
                      type: NKBadgeType.success,
                      child: NKButton(size: NKButtonSize.sm, child: const Text('Overflow'), onPressed: () {}),
                    ),
                    NKBadge(
                      variant: NKBadgeVariant.text,
                      text: 'new',
                      type: NKBadgeType.info,
                      child: NKButton(size: NKButtonSize.sm, child: const Text('Text'), onPressed: () {}),
                    ),
                  ],
                ),
                const SizedBox(height: NKSpacing.xxl),
                _sectionTitle('Avatar & Switch', palette),
                NKSpace(
                  wrap: true,
                  size: NKSpacing.md,
                  align: NKSpaceAlign.center,
                  children: [
                    const NKAvatar(text: '张'),
                    const NKAvatar(text: '李', size: 52),
                    const NKAvatar(icon: Icons.person_outline, size: 64),
                    const NKAvatar(text: 'NK', size: 40, variant: NKAvatarVariant.square),
                    NKSwitch(
                      value: _switchValue,
                      label: 'Switch',
                      onChanged: (value) => setState(() => _switchValue = value),
                    ),
                    const NKSwitch(value: false, label: 'Disabled', disabled: true),
                  ],
                ),
                const SizedBox(height: NKSpacing.xxl),
                _sectionTitle('Card & Divider', palette),
                NKCard(
                  variant: NKCardVariant.outlined,
                  child: Text('Outlined card content', style: TextStyle(color: palette.neutral700)),
                ),
                const SizedBox(height: NKSpacing.md),
                NKCard(
                  variant: NKCardVariant.elevated,
                  onTap: () {},
                  child: Text('Elevated clickable card', style: TextStyle(color: palette.neutral700)),
                ),
                const NKDivider(),
                const NKDivider(label: 'dashed divider', dashed: true),
                const SizedBox(height: NKSpacing.xxl),
                _sectionTitle('Loading & Empty', palette),
                const NKSpace(
                  wrap: true,
                  size: NKSpacing.lg,
                  align: NKSpaceAlign.center,
                  children: [
                    NKLoading(size: NKLoadingSize.sm),
                    NKLoading(),
                    NKLoading(size: NKLoadingSize.lg),
                    NKLoading(variant: NKLoadingVariant.dots),
                    NKLoading(variant: NKLoadingVariant.bar),
                  ],
                ),
                const SizedBox(height: NKSpacing.lg),
                NKCard(
                  variant: NKCardVariant.flat,
                  child: NKEmpty(
                    title: '暂无数据',
                    description: '来自 NKEmpty 组件',
                    action: NKButton(size: NKButtonSize.sm, child: const Text('重新加载'), onPressed: () {}),
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _sectionTitle(String title, NKPalette palette) {
    return Padding(
      padding: const EdgeInsets.only(bottom: NKSpacing.md),
      child: Text(
        title,
        style: TextStyle(
          fontSize: NKTypography.fontSizeXl,
          fontWeight: FontWeight.w600,
          color: palette.neutral900,
        ),
      ),
    );
  }
}
