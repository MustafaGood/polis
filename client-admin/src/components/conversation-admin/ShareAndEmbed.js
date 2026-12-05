// Copyright (C) 2012-present, The Authors. This program is free software: you can redistribute it and/or  modify it under the terms of the GNU Affero General Public License, version 3, as published by the Free Software Foundation. This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the GNU Affero General Public License for more details. You should have received a copy of the GNU Affero General Public License along with this program.  If not, see <http://www.gnu.org/licenses/>.

import { Heading, Text, Box } from 'theme-ui'
import { Link, useParams } from 'react-router'

import { useConversationData } from '../../util/conversation_data'
import ConversationHasCommentsCheck from './ConversationHasCommentsCheck'
import ParticipantXids from './ParticipantXids'
import Url from '../../util/url'

const ShareAndEmbed = () => {
  const params = useParams()
  const conversationData = useConversationData()
  const participantUrl = conversationData.treevite_enabled
    ? Url.urlPrefix + 'alpha/' + params.conversation_id
    : Url.urlPrefix + params.conversation_id
  const isLocal = ['localhost', '127.0.0.1'].includes(document.location.hostname)
  const localEidTestUrl = `http://127.0.0.1:4322/${encodeURIComponent(params.conversation_id)}`

  const constructEmbeddedOnMarkup = () => {
    return (
      <p data-testid="embed-page">
        {'Embedded on: '}
        <a style={{ color: 'black' }} target="blank" href={conversationData.parent_url}>
          {conversationData.parent_url}
        </a>
      </p>
    )
  }

  return (
    <div>
      <Heading
        as="h3"
        sx={{
          fontSize: [3, null, 4],
          lineHeight: 'body',
          mb: [3, null, 4]
        }}>
        Distribute
      </Heading>
      <ConversationHasCommentsCheck
        conversation_id={params.conversation_id}
        strict_moderation={conversationData.strict_moderation}
      />
      <Box sx={{ mb: [3] }}>
        <Text
          sx={{
            display: 'block',
            mb: [2]
          }}>
          Share
        </Text>
        <Text
          sx={{
            display: 'block',
            mb: [2]
          }}>
          <a target="blank" href={participantUrl}>
            {participantUrl}
          </a>
        </Text>
        {isLocal && (
          <Text sx={{ display: 'block', mb: [2] }}>
            <a href={localEidTestUrl} target="_blank" rel="noopener noreferrer">
              Local BankID/Freja prototype
            </a>
            {' (requires the local test server; authentication may not work)'}
          </Text>
        )}
      </Box>
      <Box sx={{ mb: [5] }}>
        <Text
          sx={{
            display: 'block',
            mb: [2]
          }}>
          Embed
        </Text>
        <div>
          <pre>
            {'<div'}
            {" class='polis'"}
            {" data-conversation_id='" + params.conversation_id + "'>"}
            {'</div>\n'}
            {"<script async src='" + Url.urlPrefix + "embed.js'></script>"}
          </pre>
        </div>
        <Text
          sx={{
            display: 'block',
            maxWidth: ['100%', '100%', '35em'],
            mt: [2]
          }}>
          This embed code can only be used to embed a single conversation.{' '}
          <Link to="/integrate">I want to integrate pol.is on my entire site.</Link>
        </Text>
        <div>{conversationData.parent_url ? constructEmbeddedOnMarkup() : ''}</div>
      </Box>

      <ParticipantXids conversation_id={params.conversation_id} />
    </div>
  )
}

export default ShareAndEmbed
