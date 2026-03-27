import clsx from "clsx";

import { getClientColor } from "../clients";
import { Avatar } from "../components/Avatar";
import { microphoneIcon, microphoneMutedIcon } from "../components/icons";
import { t } from "../i18n";

import { register } from "./register";

import type { GoToCollaboratorComponentProps } from "../components/UserList";

export const actionGoToCollaborator = register({
  name: "goToCollaborator",
  label: "Go to a collaborator",
  viewMode: true,
  trackEvent: false,
  // This action is kept as the shared collaborator renderer, but this fork
  // intentionally disables click-to-follow behavior.
  perform: () => false,
  PanelComponent: ({ data }) => {
    const { socketId, collaborator, withName } =
      data as GoToCollaboratorComponentProps;
    const noop = () => {};

    const background = getClientColor(socketId, collaborator);

    const statusClassNames = clsx({
      "is-current-user": collaborator.isCurrentUser === true,
      "is-speaking": collaborator.isSpeaking,
      "is-in-call": collaborator.isInCall,
      "is-muted": collaborator.isMuted,
    });

    const statusIconJSX = collaborator.isInCall ? (
      collaborator.isSpeaking ? (
        <div
          className="UserList__collaborator-status-icon-speaking-indicator"
          title={t("userList.hint.isSpeaking")}
        >
          <div />
          <div />
          <div />
        </div>
      ) : collaborator.isMuted ? (
        <div
          className="UserList__collaborator-status-icon-microphone-muted"
          title={t("userList.hint.micMuted")}
        >
          {microphoneMutedIcon}
        </div>
      ) : (
        <div title={t("userList.hint.inCall")}>{microphoneIcon}</div>
      )
    ) : null;

    return withName ? (
      <div
        className={`dropdown-menu-item dropdown-menu-item-base UserList__collaborator UserList__collaborator--readonly ${statusClassNames}`}
        style={{ [`--avatar-size` as any]: "1.5rem" }}
      >
        <Avatar
          color={background}
          onClick={noop}
          name={collaborator.username || ""}
          src={collaborator.avatarUrl}
          className={statusClassNames}
        />
        <div className="UserList__collaborator-name">
          {collaborator.username}
        </div>
        <div className="UserList__collaborator-status-icons" aria-hidden>
          {statusIconJSX}
        </div>
      </div>
    ) : (
      <div
        className={`UserList__collaborator UserList__collaborator--avatar-only UserList__collaborator--readonly ${statusClassNames}`}
      >
        <Avatar
          color={background}
          onClick={noop}
          name={collaborator.username || ""}
          src={collaborator.avatarUrl}
          className={statusClassNames}
        />
        {statusIconJSX && (
          <div className="UserList__collaborator-status-icon">
            {statusIconJSX}
          </div>
        )}
      </div>
    );
  },
});
