(function(window, document) {
  'use strict';

  var root = document.getElementById('comments');
  if (!root) return;

  var supabaseUrl = root.getAttribute('data-supabase-url');
  var supabaseKey = root.getAttribute('data-supabase-key');
  var postSlug = normalizeSlug(root.getAttribute('data-post-slug') || window.location.pathname);

  if (!supabaseUrl || !supabaseKey || !window.supabase || !window.supabase.createClient) {
    return;
  }

  var authContainer = root.querySelector('[data-comments-auth]');
  var composerContainer = root.querySelector('[data-comments-composer]');
  var rootForm = root.querySelector('[data-root-comment-form]');
  var statusEl = root.querySelector('[data-comments-status]');
  var listEl = root.querySelector('[data-comments-list]');
  var countEl = root.querySelector('[data-comments-count]');

  var client = window.supabase.createClient(supabaseUrl, supabaseKey, {
    auth: {
      flowType: 'pkce',
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true
    }
  });

  var state = {
    user: null,
    comments: [],
    activeReplyParentId: null,
    submitting: false
  };

  function normalizeSlug(slug) {
    try {
      slug = decodeURIComponent(slug);
    } catch (e) {
      // Keep original string if malformed URI encoding
    }
    if (!slug.startsWith('/')) slug = '/' + slug;
    return slug;
  }

  function safeAvatarUrl(url) {
    if (typeof url !== 'string') return null;
    var trimmed = url.trim();
    if (/^https?:\/\//i.test(trimmed) && trimmed.length <= 500) {
      return trimmed;
    }
    return null;
  }

  function extractDisplayName(user) {
    if (!user) return 'Anonymous';
    var meta = user.user_metadata || {};
    var candidate =
      meta.user_name ||
      meta.preferred_username ||
      meta.full_name ||
      meta.name ||
      (user.email ? user.email.split('@')[0] : null) ||
      'User';
    return String(candidate).trim().slice(0, 80) || 'User';
  }

  function extractAvatarUrl(user) {
    if (!user || !user.user_metadata) return null;
    return safeAvatarUrl(user.user_metadata.avatar_url || user.user_metadata.picture);
  }

  function formatDate(isoString) {
    var date = new Date(isoString);
    if (isNaN(date.getTime())) return '';
    var y = date.getFullYear();
    var m = String(date.getMonth() + 1).padStart(2, '0');
    var d = String(date.getDate()).padStart(2, '0');
    var hh = String(date.getHours()).padStart(2, '0');
    var mm = String(date.getMinutes()).padStart(2, '0');
    return y + '-' + m + '-' + d + ' ' + hh + ':' + mm;
  }

  function setStatus(message, isError) {
    if (!message) {
      statusEl.hidden = true;
      statusEl.textContent = '';
      statusEl.classList.remove('is-error');
      return;
    }
    statusEl.hidden = false;
    statusEl.textContent = message;
    statusEl.classList.toggle('is-error', Boolean(isError));
  }

  function cleanAuthQueryParams() {
    if (!window.history || !window.history.replaceState) return;
    var url = new URL(window.location.href);
    var changed = false;
    ['code', 'error', 'error_code', 'error_description'].forEach(function(param) {
      if (url.searchParams.has(param)) {
        url.searchParams.delete(param);
        changed = true;
      }
    });
    if (changed) {
      window.history.replaceState({}, document.title, url.pathname + url.search + url.hash);
    }
  }

  function createAvatarElement(url, name) {
    if (url) {
      var img = document.createElement('img');
      img.className = 'comment-avatar';
      img.src = url;
      img.alt = name;
      img.loading = 'lazy';
      img.referrerPolicy = 'no-referrer';
      return img;
    }
    var fallback = document.createElement('span');
    fallback.className = 'comment-avatar comment-avatar-fallback';
    fallback.textContent = (name || '?').charAt(0).toUpperCase();
    fallback.setAttribute('aria-hidden', 'true');
    return fallback;
  }

  function signIn(provider) {
    setStatus('', false);
    var redirectTo = window.location.origin + window.location.pathname + '#comments';
    client.auth.signInWithOAuth({
      provider: provider,
      options: { redirectTo: redirectTo }
    }).then(function(result) {
      if (result.error) {
        setStatus('로그인을 시작할 수 없습니다: ' + result.error.message, true);
      }
    });
  }

  function signOut() {
    setStatus('', false);
    client.auth.signOut().then(function(result) {
      if (result.error) {
        setStatus('로그아웃 중 오류가 발생했습니다: ' + result.error.message, true);
      }
    });
  }

  function renderAuth() {
    authContainer.textContent = '';

    if (state.user) {
      var userBar = document.createElement('div');
      userBar.className = 'comments-user-bar';

      var profile = document.createElement('div');
      profile.className = 'comments-user-profile';
      var displayName = extractDisplayName(state.user);
      profile.appendChild(createAvatarElement(extractAvatarUrl(state.user), displayName));

      var nameSpan = document.createElement('span');
      nameSpan.className = 'comments-user-name';
      nameSpan.textContent = displayName;
      profile.appendChild(nameSpan);

      var logoutBtn = document.createElement('button');
      logoutBtn.type = 'button';
      logoutBtn.className = 'comment-btn comment-btn-ghost';
      logoutBtn.textContent = '로그아웃';
      logoutBtn.addEventListener('click', signOut);

      userBar.appendChild(profile);
      userBar.appendChild(logoutBtn);
      authContainer.appendChild(userBar);
      composerContainer.hidden = false;
      return;
    }

    composerContainer.hidden = true;
    var promptBox = document.createElement('div');
    promptBox.className = 'comments-login-box';

    var promptText = document.createElement('p');
    promptText.className = 'comments-login-text';
    promptText.textContent = '댓글을 작성하려면 소셜 계정으로 로그인하세요.';

    var btnGroup = document.createElement('div');
    btnGroup.className = 'comments-login-buttons';

    var githubBtn = document.createElement('button');
    githubBtn.type = 'button';
    githubBtn.className = 'comment-btn comment-btn-oauth';
    githubBtn.textContent = 'GitHub로 로그인';
    githubBtn.addEventListener('click', function() { signIn('github'); });

    var googleBtn = document.createElement('button');
    googleBtn.type = 'button';
    googleBtn.className = 'comment-btn comment-btn-oauth';
    googleBtn.textContent = 'Google로 로그인';
    googleBtn.addEventListener('click', function() { signIn('google'); });

    btnGroup.appendChild(githubBtn);
    btnGroup.appendChild(googleBtn);
    promptBox.appendChild(promptText);
    promptBox.appendChild(btnGroup);
    authContainer.appendChild(promptBox);
  }

  function submitComment(content, parentId, formEl) {
    if (!state.user || state.submitting) return;
    var trimmed = content.trim();
    if (!trimmed) return;

    state.submitting = true;
    setStatus('', false);
    var submitBtn = formEl.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    client
      .from('comments')
      .insert({
        post_slug: postSlug,
        parent_id: parentId || null,
        user_id: state.user.id,
        author_name: extractDisplayName(state.user),
        author_avatar_url: extractAvatarUrl(state.user),
        content: trimmed
      })
      .select('id, post_slug, parent_id, user_id, author_name, author_avatar_url, content, created_at')
      .single()
      .then(function(result) {
        state.submitting = false;
        if (submitBtn) submitBtn.disabled = false;

        if (result.error) {
          setStatus('댓글 등록에 실패했습니다: ' + result.error.message, true);
          return;
        }

        if (formEl) formEl.reset();
        if (parentId) state.activeReplyParentId = null;
        if (result.data) {
          state.comments.push(result.data);
          renderComments();
        } else {
          loadComments();
        }
      });
  }

  function deleteComment(commentId, hasReplies) {
    if (!state.user || state.submitting) return;
    var message = hasReplies
      ? '이 댓글을 삭제하면 달린 답글도 함께 삭제됩니다. 삭제할까요?'
      : '댓글을 삭제할까요?';
    if (!window.confirm(message)) return;

    setStatus('', false);
    client
      .from('comments')
      .delete()
      .eq('id', commentId)
      .then(function(result) {
        if (result.error) {
          setStatus('댓글 삭제에 실패했습니다: ' + result.error.message, true);
          return;
        }
        state.comments = state.comments.filter(function(item) {
          return item.id !== commentId && item.parent_id !== commentId;
        });
        if (state.activeReplyParentId === commentId) {
          state.activeReplyParentId = null;
        }
        renderComments();
      });
  }

  function createCommentCard(comment, isReply, replyCount) {
    var article = document.createElement('article');
    article.className = isReply ? 'comment-item comment-reply' : 'comment-item';

    var meta = document.createElement('div');
    meta.className = 'comment-meta';

    var authorWrap = document.createElement('div');
    authorWrap.className = 'comment-author-wrap';
    authorWrap.appendChild(createAvatarElement(safeAvatarUrl(comment.author_avatar_url), comment.author_name));

    var authorName = document.createElement('span');
    authorName.className = 'comment-author';
    authorName.textContent = comment.author_name;
    authorWrap.appendChild(authorName);

    var dateEl = document.createElement('time');
    dateEl.className = 'comment-date';
    dateEl.dateTime = comment.created_at;
    dateEl.textContent = formatDate(comment.created_at);
    authorWrap.appendChild(dateEl);

    meta.appendChild(authorWrap);

    var actions = document.createElement('div');
    actions.className = 'comment-actions';

    if (!isReply && state.user) {
      var replyBtn = document.createElement('button');
      replyBtn.type = 'button';
      replyBtn.className = 'comment-action-btn';
      replyBtn.textContent = state.activeReplyParentId === comment.id ? '취소' : '답글';
      replyBtn.addEventListener('click', function() {
        state.activeReplyParentId = state.activeReplyParentId === comment.id ? null : comment.id;
        renderComments();
      });
      actions.appendChild(replyBtn);
    }

    if (state.user && state.user.id === comment.user_id) {
      var deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'comment-action-btn comment-action-delete';
      deleteBtn.textContent = '삭제';
      deleteBtn.addEventListener('click', function() {
        deleteComment(comment.id, replyCount > 0);
      });
      actions.appendChild(deleteBtn);
    }

    if (actions.childNodes.length > 0) {
      meta.appendChild(actions);
    }

    var body = document.createElement('div');
    body.className = 'comment-body';
    body.textContent = comment.content;

    article.appendChild(meta);
    article.appendChild(body);
    return article;
  }

  function createReplyForm(parentId) {
    var form = document.createElement('form');
    form.className = 'comment-form comment-reply-form';

    var textarea = document.createElement('textarea');
    textarea.className = 'comment-textarea';
    textarea.name = 'content';
    textarea.rows = 2;
    textarea.maxLength = 4000;
    textarea.placeholder = '답글을 남겨보세요...';
    textarea.required = true;

    var actions = document.createElement('div');
    actions.className = 'comment-form-actions';

    var cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'comment-btn comment-btn-ghost';
    cancelBtn.textContent = '취소';
    cancelBtn.addEventListener('click', function() {
      state.activeReplyParentId = null;
      renderComments();
    });

    var submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.className = 'comment-btn comment-btn-primary';
    submitBtn.textContent = '답글 작성';

    actions.appendChild(cancelBtn);
    actions.appendChild(submitBtn);
    form.appendChild(textarea);
    form.appendChild(actions);

    form.addEventListener('submit', function(event) {
      event.preventDefault();
      submitComment(textarea.value, parentId, form);
    });

    return form;
  }

  function renderComments() {
    listEl.textContent = '';
    countEl.textContent = state.comments.length > 0 ? '(' + state.comments.length + ')' : '';

    if (state.comments.length === 0) {
      var empty = document.createElement('p');
      empty.className = 'comments-empty';
      empty.textContent = '아직 댓글이 없습니다.';
      listEl.appendChild(empty);
      return;
    }

    var roots = [];
    var repliesByParent = Object.create(null);

    state.comments.forEach(function(item) {
      if (item.parent_id == null) {
        roots.push(item);
      } else {
        if (!repliesByParent[item.parent_id]) {
          repliesByParent[item.parent_id] = [];
        }
        repliesByParent[item.parent_id].push(item);
      }
    });

    roots.forEach(function(comment) {
      var replies = repliesByParent[comment.id] || [];
      var thread = document.createElement('div');
      thread.className = 'comment-thread';

      thread.appendChild(createCommentCard(comment, false, replies.length));

      if (replies.length > 0 || state.activeReplyParentId === comment.id) {
        var repliesWrap = document.createElement('div');
        repliesWrap.className = 'comment-replies';

        replies.forEach(function(reply) {
          repliesWrap.appendChild(createCommentCard(reply, true, 0));
        });

        if (state.user && state.activeReplyParentId === comment.id) {
          repliesWrap.appendChild(createReplyForm(comment.id));
        }

        thread.appendChild(repliesWrap);
      }

      listEl.appendChild(thread);
    });
  }

  function loadComments() {
    client
      .from('comments')
      .select('id, post_slug, parent_id, user_id, author_name, author_avatar_url, content, created_at')
      .eq('post_slug', postSlug)
      .order('created_at', { ascending: true })
      .then(function(result) {
        if (result.error) {
          listEl.textContent = '';
          setStatus('댓글을 불러오지 못했습니다: ' + result.error.message, true);
          return;
        }
        state.comments = result.data || [];
        renderComments();
      });
  }

  if (rootForm) {
    rootForm.addEventListener('submit', function(event) {
      event.preventDefault();
      var textarea = rootForm.querySelector('textarea[name="content"]');
      if (!textarea) return;
      submitComment(textarea.value, null, rootForm);
    });
  }

  client.auth.onAuthStateChange(function(event, session) {
    state.user = session ? session.user : null;
    if (event === 'SIGNED_IN') {
      cleanAuthQueryParams();
    }
    renderAuth();
    renderComments();
  });

  client.auth.getSession().then(function(result) {
    if (result.error) {
      setStatus('인증 상태를 확인하지 못했습니다: ' + result.error.message, true);
    }
    state.user = result.data && result.data.session ? result.data.session.user : null;
    cleanAuthQueryParams();
    renderAuth();
    loadComments();
  });
})(window, document);
