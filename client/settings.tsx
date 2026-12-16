import { useSettings, type PluginSurfaceProps } from "@getpaseo/plugin/client";
import {
  SettingsAction,
  SettingsCard,
  SettingsInput,
  SettingsSection,
  SettingsSwitch,
} from "@getpaseo/plugin/client/ui";
import { useToast } from "@getpaseo/plugin/client/react-native";
import { COMPONENTS } from "../shared/core/catalog";
import type { GenUiSettings } from "../shared/settings";
import React from "react";
import { Text, View } from "react-native";
import { genuiSettings } from "../shared/settings";

const COMPONENT_COUNT = Object.keys(COMPONENTS).length;

const HINT_INSTRUCTIONS =
  "创建新会话时，自动将包含 " +
  COMPONENT_COUNT +
  " 个组件的 ```ui 与 ```app 语法参考附加到系统提示词中。";

const HINT_REPAIR =
  "当回复中的 ```ui 代码块渲染报错时，自动向智能体追发一次修复请求。该追发会触发新一轮回复，结束后会话将重新标记为未读。";

const HINT_SIDEBAR =
  "关闭后隐藏左侧边栏的「Gen-UI 组件画廊」入口，仍可通过 /genui-gallery 命令随时打开画廊。";

const HINT_LOOKUPS =
  "允许 ImageSearch（Wikimedia Commons）、Map（Photon 地理编码与 OpenStreetMap 瓦片）及外链 Image 通过本插件在 DSH 宿主端的服务端代理访问外部资源（内置私网 IP 防护与缓存）。";

const HINT_FOLDERS =
  "除工作区、会话临时目录与 /tmp 外，允许 Load、Snippet 和 Image 读取的额外目录路径（多个目录用英文逗号或换行分隔）。";

export function GenUiSettingsScreen({ theme }: PluginSurfaceProps) {
  const settings = useSettings(genuiSettings);
  const toast = useToast();
  const [folders, setFolders] = React.useState<string | null>(null);

  if (settings.status === "loading") {
    return (
      <View style={{ padding: 16 }}>
        <Text style={{ color: theme.colors.foregroundMuted, fontSize: 13 }}>正在加载配置…</Text>
      </View>
    );
  }

  if (settings.status !== "ready") {
    return (
      <View style={{ padding: 16 }}>
        <Text style={{ color: theme.colors.statusDanger, fontSize: 13 }}>{settings.error}</Text>
      </View>
    );
  }

  const { values, revision, save } = settings;

  const persist = (next: GenUiSettings) => {
    void save(next, revision).then(
      () => toast.show("配置已保存", { variant: "success" }),
      (cause: unknown) => toast.error(cause instanceof Error ? cause.message : String(cause)),
    );
  };

  return (
    <View style={{ gap: 16 }}>
      <SettingsSection title="智能体指令">
        <SettingsCard>
          <SettingsSwitch
            label="自动为新会话注入交互式 UI 规范"
            hint={HINT_INSTRUCTIONS}
            value={values.autoInstructions}
            onValueChange={(autoInstructions) => {
              persist({ ...values, autoInstructions });
            }}
          />
          <SettingsSwitch
            label="渲染失败时自动请求智能体修复"
            hint={HINT_REPAIR}
            value={values.autoRepair}
            onValueChange={(autoRepair) => {
              persist({ ...values, autoRepair });
            }}
          />
        </SettingsCard>
      </SettingsSection>

      <SettingsSection title="侧边栏">
        <SettingsCard>
          <SettingsSwitch
            label="在侧边栏显示 Gen-UI 组件画廊入口"
            hint={HINT_SIDEBAR}
            value={values.sidebarItem}
            onValueChange={(sidebarItem) => {
              persist({ ...values, sidebarItem });
            }}
          />
        </SettingsCard>
      </SettingsSection>

      <SettingsSection title="网络与在线检索">
        <SettingsCard>
          <SettingsSwitch
            label="允许联网检索与地图瓦片"
            hint={HINT_LOOKUPS}
            value={values.webLookups}
            onValueChange={(webLookups) => {
              persist({ ...values, webLookups });
            }}
          />
        </SettingsCard>
      </SettingsSection>

      <SettingsSection title="本地文件读取">
        <SettingsCard>
          <SettingsInput
            label="额外可读目录"
            hint={HINT_FOLDERS}
            initialValue={values.extraFolders}
            placeholder="~/dev/scratch"
            onChangeText={setFolders}
          />
          <SettingsAction
            label="应用目录配置变更"
            actionLabel="保存"
            disabled={folders === null || folders === values.extraFolders}
            onPress={() => {
              if (folders !== null) persist({ ...values, extraFolders: folders });
            }}
          />
        </SettingsCard>
      </SettingsSection>
    </View>
  );
}